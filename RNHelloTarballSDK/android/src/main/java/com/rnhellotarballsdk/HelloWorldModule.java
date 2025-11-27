package com.rnhellotarballsdk;

import com.facebook.react.bridge.ReactApplicationContext;
import com.facebook.react.bridge.ReactContextBaseJavaModule;
import com.facebook.react.bridge.ReactMethod;
import android.util.Log;

public class HelloWorldModule extends ReactContextBaseJavaModule {
    HelloWorldModule(ReactApplicationContext context) {
        super(context);
    }

    @Override
    public String getName() {
        return "HelloWorldModule";
    }

    @ReactMethod
    public void sayHello() {
        Log.d("HelloWorldModule", "Hello from Android!");
    }
}
