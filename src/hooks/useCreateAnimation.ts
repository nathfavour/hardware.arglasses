import { Object3D } from 'three'

export default function useCreateAnimation() {
  return async (object: Object3D | null) => {
    if (!object) return

    const canvas = document.querySelector('canvas')
    if (!canvas) {
      alert('Canvas not found.')
      return
    }

    // Helper to show/hide labels (assumes last children are labels)
    function setLabelsVisible(visible: boolean) {
      for (let i = 7; i < object.children.length; i++) {
        object.children[i].visible = visible
      }
    }

    // Save original positions
    const originalPositions = object.children.slice(0, 7).map(child => child.position.clone())

    // Exploded positions for each part
    const explodedPositions = [
      originalPositions[0].clone().add({ x: 0, y: 0.3, z: 0 }),   // Frame up
      originalPositions[1].clone().add({ x: -0.5, y: 0, z: 0.2 }), // Left lens left+forward
      originalPositions[2].clone().add({ x: 0.5, y: 0, z: 0.2 }),  // Right lens right+forward
      originalPositions[3].clone().add({ x: -0.7, y: 0, z: -0.5 }),// Left handle left+back
      originalPositions[4].clone().add({ x: 0.7, y: 0, z: -0.5 }), // Right handle right+back
      originalPositions[5].clone().add({ x: -1, y: -0.2, z: -0.7 }),// Left mic further left+down+back
      originalPositions[6].clone().add({ x: 1, y: -0.2, z: -0.7 }), // Right mic further right+down+back
    ]

    // Set up MediaRecorder
    // @ts-ignore
    const stream = canvas.captureStream(60)
    const recorder = new MediaRecorder(stream, { mimeType: 'video/webm' })
    const chunks: BlobPart[] = []

    recorder.ondataavailable = (e) => {
      if (e.data.size > 0) chunks.push(e.data)
    }

    recorder.onstop = () => {
      const blob = new Blob(chunks, { type: 'video/webm' })
      const url = URL.createObjectURL(blob)
      const a = document.createElement('a')
      a.href = url
      a.download = 'animation.webm'
      a.click()
      setTimeout(() => URL.revokeObjectURL(url), 1000)
    }

    recorder.start()

    // Animation timeline
    const fps = 60
    const explodeFrames = fps * 1.2
    const zoomFrames = fps * 0.8
    const labelFrames = fps * 1.0
    const reassembleFrames = fps * 1.2
    const totalFrames = explodeFrames + zoomFrames + labelFrames + reassembleFrames

    let frame = 0
    let zoomed = false
    let labelsShown = false

    // Save original camera position if possible
    const camera = (canvas as any).__reactThreeFiber?.getState?.().camera || null
    const origCamPos = camera ? camera.position.clone() : null

    function animate() {
      frame++

      // Explode parts
      if (frame <= explodeFrames) {
        for (let i = 0; i < 7; i++) {
          object.children[i].position.lerpVectors(
            originalPositions[i],
            explodedPositions[i],
            frame / explodeFrames
          )
        }
      }
      // Zoom in
      else if (frame <= explodeFrames + zoomFrames) {
        if (camera && !zoomed) {
          camera.position.lerpVectors(
            origCamPos,
            origCamPos.clone().add({ x: 0, y: 0, z: 1 }),
            (frame - explodeFrames) / zoomFrames
          )
          camera.updateProjectionMatrix()
        }
        zoomed = true
      }
      // Show labels
      else if (frame <= explodeFrames + zoomFrames + labelFrames) {
        if (!labelsShown) {
          setLabelsVisible(true)
          labelsShown = true
        }
      }
      // Reassemble
      else if (frame <= totalFrames) {
        for (let i = 0; i < 7; i++) {
          object.children[i].position.lerpVectors(
            explodedPositions[i],
            originalPositions[i],
            (frame - (explodeFrames + zoomFrames + labelFrames)) / reassembleFrames
          )
        }
        if (labelsShown) {
          setLabelsVisible(false)
          labelsShown = false
        }
        if (camera && zoomed) {
          camera.position.lerpVectors(
            origCamPos.clone().add({ x: 0, y: 0, z: 1 }),
            origCamPos,
            (frame - (explodeFrames + zoomFrames + labelFrames)) / reassembleFrames
          )
          camera.updateProjectionMatrix()
        }
      }

      if (frame < totalFrames) {
        requestAnimationFrame(animate)
      } else {
        recorder.stop()
        // Reset positions and camera
        for (let i = 0; i < 7; i++) {
          object.children[i].position.copy(originalPositions[i])
        }
        setLabelsVisible(false)
        if (camera && origCamPos) {
          camera.position.copy(origCamPos)
          camera.updateProjectionMatrix()
        }
      }
    }

    // Hide labels at start
    setLabelsVisible(false)
    animate()
  }
}
