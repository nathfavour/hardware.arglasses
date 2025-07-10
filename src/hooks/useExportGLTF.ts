import { GLTFExporter } from 'three/examples/jsm/exporters/GLTFExporter'
import { Object3D } from 'three'

export default function useExportGLTF() {
  let link = document.getElementById('glb-download-link') as HTMLAnchorElement | null
  if (!link) {
    link = document.createElement('a')
    link.id = 'glb-download-link'
    link.style.display = 'none'
    document.body.appendChild(link)
  }

  function save(blob: Blob, filename: string) {
    link!.href = URL.createObjectURL(blob)
    link!.download = filename
    link!.click()
  }

  return (object: Object3D | null) => {
    if (!object) return
    const exporter = new GLTFExporter()
    exporter.parse(
      object,
      (result: any) => {
        if (typeof result === 'object' && !(result instanceof ArrayBuffer)) {
          const json = JSON.stringify(result, null, 2)
          save(new Blob([json], { type: 'application/json' }), 'arglasses.gltf')
        }
      },
      { binary: false }
    )
  }
}
