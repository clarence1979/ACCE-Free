# Free classroom software by Clarence Goh

Twelve Digital Technologies apps for schools. They run in a web browser, with no login and nothing to pay. Each folder is one app: open its `index.html`, or use the link.

| App | What it does | Folder |
| --- | --- | --- |
| [CyberSim](https://hack.teachingtools.dev/) | Cybersecurity labs: denial-of-service, man-in-the-middle and a practice hacking range, all simulated. | [`cybersim`](cybersim) |
| [Thornwick](https://gandalf.teachingtools.dev/) | Talk the guard into giving up the password, and learn how prompt injection works. | [`gandalf`](gandalf) |
| [Network Route Tracer](https://network.teachingtools.dev/) | Follow the path a message takes across the internet. | [`networkroutetracer`](networkroutetracer) |
| [Electronics and Raspberry Pi 5](https://electronics.teachingtools.dev/) | Electrical safety, components, circuits and a Pi simulator. | [`electronics-and-pi5`](electronics-and-pi5) |
| [Sense Forge](https://sensehat.teachingtools.dev/) | Program a Raspberry Pi Sense HAT in Python without the hardware. | [`senseforge`](senseforge) |
| [Drone Education Hub](https://drones.teachingtools.dev/) | Fly a simulated or real Tello drone with blocks or Python. | [`droneblockstudio`](droneblockstudio) |
| [Tello Drone Simulator](https://drone.teachingtools.dev/) | Fly a 3D Tello drone by typing or saying what it should do. | [`drone-simulator`](drone-simulator) |
| [Visual Python](https://python.teachingtools.dev/) | Learn Python by seeing what each line does. | [`learning-python`](learning-python) |
| [VCE Pseudocode Studio](https://pseudocode.teachingtools.dev/) | Write, run and practise VCE pseudocode. | [`pseudocodestudio`](pseudocodestudio) |
| [Blender Labs](https://blender.teachingtools.dev/) | Step-by-step 3D labs: cloth, water, fire, characters and more. | [`blender-lessons`](blender-lessons) |
| [Operation Sentry](https://sentry.teachingtools.dev/) | Build and program a Raspberry Pi intruder alarm, step by step. | [`operation-sentry`](operation-sentry) |
| [EcoCity Studio](https://city.teachingtools.dev/) | Plan a 3D city and see what each choice does to the environment. | [`city`](city) |

More free teacher tools: [teachingtools.dev](https://teachingtools.dev/)

Also here: [`tello-edutech-2024`](tello-edutech-2024), the Python code for the voice-controlled Tello drones shown at EduTECH and DigiCon 2024.

## How this repo goes live

**This repo is the live source of every address above. Keep it public, and do not delete it.** A push to `main` updates the websites in about a minute.

- [`hosting/worker.js`](hosting/worker.js) says which folder answers at which address. To add an app, add its folder, one line there and one line in [`wrangler.jsonc`](wrangler.jsonc).
- One file can be up to 25 MB. `blender-lessons/index.html` is close to that, so put new pictures in their own files.
- The older repos of the same names are no longer live. Make changes here.
