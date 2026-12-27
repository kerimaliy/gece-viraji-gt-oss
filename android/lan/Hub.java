package dev.kerimaliy.lan;

import java.net.*;
import java.io.IOException;
import java.nio.ByteBuffer;
import java.nio.charset.StandardCharsets;
import java.util.*;
import java.util.concurrent.ConcurrentHashMap;
import java.util.concurrent.atomic.AtomicInteger;
import org.java_websocket.WebSocket;
import org.java_websocket.drafts.Draft_6455;
import org.java_websocket.handshake.ClientHandshake;
import org.java_websocket.server.WebSocketServer;

// Only the local host runs the race simulation. A peer can never address another peer.
public final class Hub extends WebSocketServer {
    static final int PORT = 5959;
    private final String ownerPath;
    private final Runnable ready, failed;
    private final Map<String,WebSocket> peers = new ConcurrentHashMap<>();
    private final AtomicInteger ids = new AtomicInteger();
    private volatile WebSocket owner;
    private volatile DatagramSocket beacon;
    private volatile boolean stopped;
    private volatile boolean openRoom;
    private InterfaceAddress wifi;
    void setWifi(InterfaceAddress net,boolean open){wifi=net;openRoom=open;}
    static InterfaceAddress wifiNetwork() throws SocketException {
        for(NetworkInterface net:Collections.list(NetworkInterface.getNetworkInterfaces())){
            if(!net.isUp() || !net.getName().matches("(wlan|swlan|softap|ap|eth|br).*"))continue;
            for(InterfaceAddress a:net.getInterfaceAddresses()){
                if(a.getAddress() instanceof Inet4Address && a.getAddress().isSiteLocalAddress())return a;
            }
        }
        throw new SocketException("No local Wi-Fi");
    }
    static boolean sameNetwork(InterfaceAddress net, InetAddress peer){
        if(!(peer instanceof Inet4Address) || !peer.isSiteLocalAddress())return false;
        int bits=net.getNetworkPrefixLength();
        if(bits<1 || bits>32)return false;
        int mask=-1 << (32-bits);
        return ((ByteBuffer.wrap(net.getAddress().getAddress()).getInt() ^
            ByteBuffer.wrap(peer.getAddress()).getInt()) & mask)==0;
    }
    private static class Session {
        String id;
        int count;
        long epoch;
    }
    Hub(String key, Runnable ready, Runnable failed) {
        super(new InetSocketAddress(PORT), 2, Collections.singletonList(
            new Draft_6455(Collections.emptyList(),Collections.singletonList(new org.java_websocket.protocols.Protocol("")), 4096)));
        ownerPath = "/host"+key;
        this.ready = ready;
        this.failed = failed;
        setReuseAddr(true);
        setTcpNoDelay(true);
        setConnectionLostTimeout(10);
    }
    static boolean local(InetAddress ip) {
        return ip.isLoopbackAddress() || ip.isSiteLocalAddress();
    }
    static String address() throws SocketException {
        String fallback = null;
        for(NetworkInterface net : Collections.list(NetworkInterface.getNetworkInterfaces())){
            if(!net.isUp() || net.isLoopback() || net.isPointToPoint()) continue;
            for(InetAddress ip: Collections.list(net.getInetAddresses())){
                if(ip instanceof Inet4Address && ip.isSiteLocalAddress()){
                    if(net.getName().startsWith("wlan"))return ip.getHostAddress();
                    if(fallback==null)fallback=ip.getHostAddress();
                }
            }
        }
        return fallback;
    }
    public synchronized void onOpen(WebSocket socket, ClientHandshake hello) {
        InetAddress ip = socket.getRemoteSocketAddress().getAddress();
        String path = hello.getResourceDescriptor();
        String origin=hello.getFieldValue("Origin");
        if(!local(ip) || (wifi!=null && !ip.isLoopbackAddress() && !sameNetwork(wifi,ip)) || !(origin.isEmpty() || origin.equals("null") ||
           origin.matches("http://(localhost|127\\.0\\.0\\.1|192\\.168\\.\\d+\\.\\d+|10\\.\\d+\\.\\d+\\.\\d+|172\\.(1[6-9]|2\\d|3[01])\\.\\d+\\.\\d+)(:\\d+)?"))){
            socket.close(1008,"LAN only");return;
        }
        Session session=new Session();
        if(owner==null && ip.isLoopbackAddress() && path.equals(ownerPath)){
            owner=socket;
            session.id="0";
        }else if(owner!=null && path.equals("/join") && peers.size()<12){
            session.id=Integer.toString(ids.incrementAndGet());
            peers.put(session.id,socket);
        }else{socket.close(1008,"Room unavailable");return;}
        socket.setAttachment(session);
        try{socket.send(socket==owner?"OK "+address():"OK");}
        catch(SocketException ex){socket.send("OK");}
    }
    public void onMessage(WebSocket socket,String message){
        Session session=socket.getAttachment();
        if(session==null || !socket.isOpen())return;
        boolean host=socket==owner;
        long now=System.nanoTime();
        if(now-session.epoch>1000000000L || session.epoch==0){session.epoch=now;session.count=0;}
        if(++session.count>(host?450:70) || message.length()>(host?3600:640)){
            socket.close(1008,"Rate");return;
        }
        if(host){
            if(message.equals("0:batch")){
                socket.send("0:batch");
                return;
            }
            int i=message.indexOf(':');
            if(i<1 || i>98)return;
            String targets=message.substring(0,i);
            if(targets.indexOf(',')>=0){
                // Only the owner can multicast. Unseated and removed sockets
                // must never receive snapshots just because they are connected.
                String payload=message.substring(i+1);
                if(!payload.startsWith("[\"s\","))return;
                String[] ids=targets.split(",");
                if(ids.length>9)return;
                for(String id:ids){
                    WebSocket peer=peers.get(id);
                    if(peer!=null && peer.isOpen()){
                        try{peer.send(payload);}
                        catch(org.java_websocket.exceptions.WebsocketNotConnectedException ignored){}
                    }
                }
                return;
            }
            WebSocket other=peers.get(targets);
            if(other!=null && other.isOpen()){
                if(i==message.length()-1)other.close();
                else other.send(message.substring(i+1));
            }
        }else{
            WebSocket target=owner;
            if(target!=null && target.isOpen())target.send(session.id+":"+message);
        }
    }
    public void onMessage(WebSocket socket,ByteBuffer data){socket.close(1003);}
    public synchronized void onClose(WebSocket socket,int code,String reason,boolean remote){
        Session s=socket.getAttachment();
        if(s==null)return;
        if(socket==owner){
            owner=null;
            for(WebSocket other:peers.values())other.close(1001,"Host left");
            peers.clear();
        }else if(peers.remove(s.id)!=null && owner!=null && owner.isOpen()){
            owner.send(s.id+":");
        }
    }
    // Discovery is passive until somebody taps Find. No player data in broadcasts.
    private void respond(){
        try(DatagramSocket udp=new DatagramSocket(PORT)){
            beacon=udp;
            udp.setSoTimeout(1500);
            byte[] answer=(openRoom?"GV61+":"GV61!").getBytes(StandardCharsets.US_ASCII);
            while(!stopped){
                DatagramPacket p=new DatagramPacket(new byte[12],12);
                try{udp.receive(p);}catch(SocketTimeoutException timeout){continue;}
                if(owner!=null && local(p.getAddress()) && (wifi==null || sameNetwork(wifi,p.getAddress())) && p.getLength()==5 &&
                   new String(p.getData(),0,5,StandardCharsets.US_ASCII).equals("GV61?")){
                    p.setData(answer);
                    udp.send(p);
                    Thread.sleep(80);
                }
            }
        }catch(Exception ignored){ /* Wi-Fi isolation: manual address still works. */ }
    }
    public void onStart(){
        if(stopped)return;
        Thread t=new Thread(this::respond,"GV-discovery");t.setDaemon(true);t.start();
        ready.run();
    }
    public void onError(WebSocket socket,Exception ex){if(socket==null && !stopped)failed.run();}
    void shutdown(){
        stopped=true;
        if(beacon!=null)beacon.close();
        try{stop(500);}catch(InterruptedException ex){Thread.currentThread().interrupt();}
    }
    public static void main(String[] args)throws IOException{
        String ip=address();
        Hub hub=new Hub("",()->System.out.println("LAN 5959 "+ip),()->System.err.println("Cannot bind 5959"));
        Runtime.getRuntime().addShutdownHook(new Thread(hub::shutdown));
        hub.start();
    }
}
