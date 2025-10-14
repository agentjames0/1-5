import * as THREE from 'three'

console.log('Hello Three.js')
console.log(THREE)

const scene = new THREE.Scene()

const geometry = new THREE.ConeGeometry(1, 2, 32)
const material = new THREE.MeshBasicMaterial({ color: 'orange' })
const mesh = new THREE.Mesh(geometry, material)

const group = new THREE.Group()
group.scale.y = 2
group.rotation.y = 0.2
scene.add(group)

const cone1 = new THREE.Mesh(
    new THREE.ConeGeometry(0.5, 1.5, 32),
    new THREE.MeshBasicMaterial({ color: 0xffa500 })
)
cone1.position.x = -1.5
group.add(cone1)

const cone2 = new THREE.Mesh(
    new THREE.ConeGeometry(0.5, 1.5, 32),
    new THREE.MeshBasicMaterial({ color: 0xffa500 })
)
cone2.position.x = 0
group.add(cone2)

const cone3 = new THREE.Mesh(
    new THREE.ConeGeometry(0.5, 1.5, 32),
    new THREE.MeshBasicMaterial({ color: 0xffa500 })
)
cone3.position.x = 5
group.add(cone3)

const axesHelper = new THREE.AxesHelper(5)
scene.add(axesHelper)

const sizes = {
    width: 800,
    height: 600
}

const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height)
camera.position.z = 5
camera.lookAt(group.position)
scene.add(camera)

const canvas = document.querySelector('canvas.webgl')
const renderer = new THREE.WebGLRenderer({ canvas })
renderer.setSize(sizes.width, sizes.height)

renderer.render(scene, camera)
