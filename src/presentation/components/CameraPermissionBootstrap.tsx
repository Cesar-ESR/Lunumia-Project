import { useEffect, useRef } from 'react'
import { Capacitor } from '@capacitor/core'
import { Camera } from '@capacitor/camera'

/** Requests Android's system camera consent as soon as the app starts. */
export function CameraPermissionBootstrap() {
  const requested = useRef(false)

  useEffect(() => {
    if (requested.current || Capacitor.getPlatform() !== 'android') return
    requested.current = true

    void Camera.checkPermissions()
      .then(({ camera }) => {
        if (camera === 'prompt' || camera === 'prompt-with-rationale')
          return Camera.requestPermissions({ permissions: ['camera'] })
        return undefined
      })
      .catch(() => {
        // A denial is handled again when the user chooses to capture a receipt.
      })
  }, [])

  return null
}
