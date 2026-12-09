package com.arorganexplorer

import android.app.Application
import com.facebook.react.PackageList
import com.facebook.react.ReactApplication
import com.facebook.react.ReactHost
import com.facebook.react.ReactNativeApplicationEntryPoint.loadReactNative
import com.facebook.react.defaults.DefaultReactHost.getDefaultReactHost
import com.viromedia.bridge.ReactViroPackage

class MainApplication : Application(), ReactApplication {

  override val reactHost: ReactHost by lazy {
    getDefaultReactHost(
      context = applicationContext,
      packageList =
        PackageList(this).packages.apply {
          // ViroReact is not autolinked (it ships prebuilt AARs); AR only, no VR/GVR mode.
          if (viroAvailable) add(ReactViroPackage(ReactViroPackage.ViroPlatform.AR))
        },
    )
  }

  /**
   * ViroReact ships ARM libraries only. On other ABIs (x86_64 emulators, some Chromebooks) its
   * package would crash the whole app at start, so it is left out: the JS side then finds no AR
   * module, and the AR Scanner shows the 3D viewer (docs/decisions.md → M7).
   */
  private val viroAvailable: Boolean by lazy {
    try {
      System.loadLibrary("viro_renderer")
      true
    } catch (e: UnsatisfiedLinkError) {
      false
    }
  }

  override fun onCreate() {
    super.onCreate()
    loadReactNative(this)
  }
}
