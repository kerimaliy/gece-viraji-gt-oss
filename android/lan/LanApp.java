package dev.kerimaliy.lan;

import android.app.*;
import android.os.Bundle;
import android.view.*;
import android.webkit.*;
import java.net.*;
import java.nio.charset.StandardCharsets;
import java.util.*;
import java.util.concurrent.*;
import org.java_websocket.client.WebSocketClient;
import org.java_websocket.drafts.Draft_6455;
import org.java_websocket.handshake.ServerHandshake;
import org.json.JSONObject;

// Retain the original activity, WebView origin, saves, sensors and JNI bindings.
public final class LanApp extends Application implements Application.ActivityLifecycleCallbacks {
    private Link link;
    @Override public void onCreate(){super.onCreate();registerActivityLifecycleCallbacks(this);}
    private WebView find(View v){
        if(v instanceof WebView)return (WebView)v;
        if(v instanceof ViewGroup){
            ViewGroup group=(ViewGroup)v;
            for(int i=0;i<group.getChildCount();i++){
                WebView w=find(group.getChildAt(i));
                if(w!=null)return w;
            }
        }
        return null;
    }
    @Override public void onActivityPostCreated(Activity a,Bundle b){
        WebView page=find(a.getWindow().getDecorView());
        if(page==null)return;
        link=new Link(page,a);
        // Android grants read access to the single document the player picks.
        String tag="gt-document";
        Picker picker=(Picker)a.getFragmentManager().findFragmentByTag(tag);
        if(picker==null){
            picker=new Picker();
            a.getFragmentManager().beginTransaction().add(picker,tag).commitNow();
        }
        page.setWebChromeClient(picker.chrome);
        page.stopLoading();
        page.addJavascriptInterface(link,"GVLan");
        page.loadUrl("https://game.local/index.html");
    }
    public void onActivityDestroyed(Activity a){
        if(link!=null){link.close();link.work.shutdown();link=null;}
    }
    public void onActivityCreated(Activity a,Bundle b){}
    public void onActivityStarted(Activity a){}
    public void onActivityStopped(Activity a){}
    public void onActivityPaused(Activity a){if(link!=null)link.prefer(0);}
    public void onActivityResumed(Activity a){if(link!=null)link.prefer(link.target);}
    public void onActivitySaveInstanceState(Activity a,Bundle b){}

    public static final class Picker extends Fragment {
        private ValueCallback<android.net.Uri[]> pending;
        private void finish(android.net.Uri uri){
            ValueCallback<android.net.Uri[]> cb=pending;
            pending=null;
            if(cb!=null) cb.onReceiveValue(uri==null?null:new android.net.Uri[]{uri});
        }
        final WebChromeClient chrome=new WebChromeClient(){
            @Override public boolean onShowFileChooser(WebView view,ValueCallback<android.net.Uri[]> cb,FileChooserParams params){
                if(pending!=null || !"https://game.local/index.html".equals(view.getUrl()))return false;
                pending=cb;
                android.content.Intent intent=new android.content.Intent(android.content.Intent.ACTION_OPEN_DOCUMENT);
                intent.addCategory(android.content.Intent.CATEGORY_OPENABLE);
                intent.setType(Arrays.asList(params.getAcceptTypes()).contains("audio/*")?"audio/*":"application/json");
                intent.addFlags(android.content.Intent.FLAG_GRANT_READ_URI_PERMISSION);
                try {startActivityForResult(intent,62);}
                catch(android.content.ActivityNotFoundException e){finish(null);}
                return true;
            }
        };
        @Override public void onActivityResult(int request,int result,android.content.Intent data){
            if(request!=62)return;
            android.net.Uri uri=result==Activity.RESULT_OK && data!=null?data.getData():null;
            finish(uri!=null && "content".equals(uri.getScheme())?uri:null);
        }
        @Override public void onDestroy(){finish(null);super.onDestroy();}
    }

    public static final class Link {
        final ExecutorService work=Executors.newSingleThreadExecutor();
        private final WebView page;
        private volatile int generation;
        private volatile WebSocketClient current;
        private Hub hub;
        private final Activity owner;
        private int target;
        Link(WebView v,Activity a){page=v;owner=a;}
        @JavascriptInterface public void refresh(int fps){
            if(fps!=30 && fps!=60 && fps!=90 && fps!=120 && fps!=144)return;
            page.post(()->{
                target=fps;
                if(page.isShown())prefer(fps);
            });
        }
        void prefer(int fps){
            if(owner.isDestroyed())return;
            Display screen=page.getDisplay();
            if(screen==null)return;
            Display.Mode current=screen.getMode();
            float rate=0;
            if(fps>60){
                for(Display.Mode mode:screen.getSupportedModes()){
                    if(mode.getPhysicalWidth()!=current.getPhysicalWidth() ||
                       mode.getPhysicalHeight()!=current.getPhysicalHeight())continue;
                    float hz=mode.getRefreshRate();
                    if(hz<60)continue;
                    if(rate==0 || (rate<fps-0.6f ? hz>rate : hz>=fps-0.6f && hz<rate))rate=hz;
                }
            }
            Window window=owner.getWindow();
            WindowManager.LayoutParams params=window.getAttributes();
            if(params.preferredRefreshRate==rate && params.preferredDisplayModeId==0)return;
            params.preferredDisplayModeId=0;
            params.preferredRefreshRate=rate;
            window.setAttributes(params);
        }
        private void event(int id,String kind,String data){
            page.post(()->{
                if(id==generation && page.isAttachedToWindow())
                    page.evaluateJavascript("window.gvLanEvent?.("+JSONObject.quote(kind)+","+JSONObject.quote(data)+")",null);
            });
        }
        private void dispose(){
            WebSocketClient old=current;
            current=null;
            if(old!=null)old.close();
            if(hub!=null){hub.shutdown();hub=null;}
        }
        @JavascriptInterface public void close(){
            generation++;
            work.execute(this::dispose);
        }
        @JavascriptInterface public void send(String packet){
            WebSocketClient c=current;
            if(c!=null && c.isOpen() && packet.length()<=3600){
                try{c.send(packet);}catch(RuntimeException ignored){}
            }
        }
        private void connect(int id,String ip,String path){
            if(id!=generation)return;
            WebSocketClient c=new WebSocketClient(URI.create("ws://"+ip+":"+Hub.PORT+path),
                new Draft_6455(Collections.emptyList(),Collections.singletonList(new org.java_websocket.protocols.Protocol("")),4096),null,4500){
                public void onOpen(ServerHandshake h){}
                public void onMessage(String data){event(id,"data",data);}
                public void onClose(int code,String reason,boolean remote){event(id,"close","");}
                public void onError(Exception error){event(id,"close","");}
            };
            if(path.equals("/join")){
                try{
                    InterfaceAddress network=Hub.wifiNetwork();
                    if(!Hub.sameNetwork(network,InetAddress.getByName(ip)))throw new SocketException();
                    Socket socket=new Socket();
                    socket.bind(new InetSocketAddress(network.getAddress(),0));
                    c.setSocket(socket);
                }catch(Exception ex){event(id,"close","");return;}
            }
            c.setTcpNoDelay(true);
            c.setConnectionLostTimeout(10);
            current=c;
            c.connect();
        }
        @JavascriptInterface public void open(String address,boolean openRoom){
            int id=++generation;
            work.execute(()->{
                dispose();
                if(id!=generation)return;
                try{
                    if(address.isEmpty()){
                        InterfaceAddress network=Hub.wifiNetwork();
                        String ip=network.getAddress().getHostAddress();
                        String key=UUID.randomUUID().toString();
                        event(id,"address",ip);
                        hub=new Hub(key,()->connect(id,"127.0.0.1","/host"+key),()->event(id,"close",""));
                        hub.setWifi(network,openRoom);
                        hub.start();
                    }else{
                        if(!address.matches("([0-9]{1,3}\\.){3}[0-9]{1,3}") ||
                            !InetAddress.getByName(address).isSiteLocalAddress())throw new SocketException();
                        connect(id,address,"/join");
                    }
                }catch(Exception ex){event(id,"close","");}
            });
        }
        @JavascriptInterface public void discover(){
            int id=generation;
            new Thread(()->{
                try{
                    InterfaceAddress network=Hub.wifiNetwork();
                    if(network.getBroadcast()==null)throw new SocketException();
                    try(DatagramSocket s=new DatagramSocket(0,network.getAddress())){
                    s.setBroadcast(true);
                    s.setSoTimeout(350);
                    byte[] q="GV61?".getBytes(StandardCharsets.US_ASCII);
                    s.send(new DatagramPacket(q,q.length,network.getBroadcast(),Hub.PORT));
                    long end=System.nanoTime()+1200000000L;
                    while(id==generation && System.nanoTime()<end){
                        DatagramPacket p=new DatagramPacket(new byte[8],8);
                        try{s.receive(p);}catch(SocketTimeoutException timeout){continue;}
                        String answer=new String(p.getData(),0,p.getLength(),StandardCharsets.US_ASCII);
                        if(p.getPort()==Hub.PORT && Hub.sameNetwork(network,p.getAddress()) &&
                           ("GV61!".equals(answer)||"GV61+".equals(answer)))
                            event(id,answer.endsWith("+")?"openRoom":"found",p.getAddress().getHostAddress());
                    }
                    }
                }catch(Exception ignored){}
                event(id,"done","");
            },"GV-find").start();
        }
    }
}
