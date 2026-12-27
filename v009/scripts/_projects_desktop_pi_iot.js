// v009/site/scripts/_projects_desktop_pi_iot.js

import { esc, qsa } from './__utils.js';
import { picoSvg, piSvg, uartSvg } from './_projects_desktop_pi_iot_pinouts.js';
import { PARTS } from './_projects_desktop_pi_iot_components.js';

const SSID = 'YOUR_HOTSPOT_NAME';
const PW = 'YOUR_PASSWORD';
const HOME = 'YOUR_NORMAL_WIFI';
const BROKER = '10.42.0.1';

const h = a => ['h', a];
const c = (a, d = 'p') => ['c', a, d];
const m = a => ['c', a, 'm'];
const l = a => ['c', a, 'l'];
const pl = a => ['c', a, 'pl'];
const n = a => ['n', a];
const t = (a, b, d) => ['t', a, b, d];

const WIFI = `import network, time

wlan = network.WLAN(network.STA_IF)
wlan.active(True)
wlan.connect("${SSID}", "${PW}")
while not wlan.isconnected():
    time.sleep(0.5)
print("Connected! IP:", wlan.ifconfig()[0])`;

const DIAGRAM = `<svg class="pi-diagram" viewBox="0 0 420 170" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
<rect x="10" y="10" width="100" height="150" rx="8"/>
<text x="60" y="92" text-anchor="middle" stroke="none" fill="currentColor" font-size="13" font-weight="bold">Pico WH</text>
<text x="102" y="52" text-anchor="end" stroke="none" fill="currentColor" font-size="10">GP15 (pin 20)</text>
<text x="102" y="132" text-anchor="end" stroke="none" fill="currentColor" font-size="10">GND (pin 18)</text>
<circle cx="110" cy="60" r="3.5" fill="currentColor"/><circle cx="110" cy="140" r="3.5" fill="currentColor"/>
<path d="M110 60H150l8-10 12 20 12-20 12 20 12-20 12 20 8-10H280V88"/>
<path d="M266 88H294L280 114Z" fill="#e05340" fill-opacity=".55"/>
<path d="M266 114H294M280 114V140H110M300 90l12-10M304 102l12-10"/>
<text x="190" y="40" text-anchor="middle" stroke="none" fill="currentColor" font-size="11">330 ohm</text>
<text x="326" y="122" stroke="none" fill="currentColor" font-size="11">red LED</text>
<text x="326" y="136" stroke="none" fill="currentColor" font-size="9">long leg up</text>
</svg>`;

const T = (x, y, s, a = 'start', z = 11) => `<text x="${x}" y="${y}" text-anchor="${a}" stroke="none" fill="currentColor" font-size="${z}">${s}</text>`;
const SV = (h, b) => `<svg class="pi-diagram" viewBox="0 0 420 ${h}" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">${b}</svg>`;
const BOX = (x, y, w, h, a, b) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8"/>${T(x + w / 2, y + h / 2 - (b ? 2 : -4), a, 'middle', 12)}${b ? T(x + w / 2, y + h / 2 + 14, b, 'middle', 9) : ''}`;
const PICO = (h, pins) => `<rect x="10" y="10" width="100" height="${h - 20}" rx="8"/>${T(60, h - 18, 'Pico WH', 'middle', 13)}${pins.map(([y, s]) => `<circle cx="110" cy="${y}" r="3.5" fill="currentColor"/>${T(102, y - 8, s, 'end', 10)}`).join('')}`;
const RES = (x, y) => `M${x} ${y}l8-10 12 20 12-20 12 20 12-20 12 20 8-10`;
const AR = (x1, y, x2) => { const d = x2 > x1 ? -1 : 1; return `<path d="M${x1} ${y}H${x2}M${x2 + 6 * d} ${y - 4}L${x2} ${y}L${x2 + 6 * d} ${y + 4}"/>`; };
const LED = (x, y) => `<path d="M${x - 14} ${y}h28l-14 26z" fill="#e05340" fill-opacity=".55"/><path d="M${x - 14} ${y + 26}h28M${x + 18} ${y + 2}l12-10M${x + 22} ${y + 14}l12-10"/>`;
const WIRE = (y, c) => `<path d="M110 ${y}H300" stroke="${c}"/><circle cx="300" cy="${y}" r="3.5" fill="currentColor"/>`;

const PUBCODE = `import network, time
from umqtt.simple import MQTTClient

wlan = network.WLAN(network.STA_IF)
wlan.active(True)
wlan.connect("${SSID}", "${PW}")
while not wlan.isconnected():
    time.sleep(0.5)

client = MQTTClient("breadbot_01", "${BROKER}")
client.connect()

count = 0
while True:
    count += 1
    client.publish(b"breadbot_01/count", str(count).encode())
    print("Published:", count)
    time.sleep(2)`;

const SUBCODE = `import network, time, machine
from umqtt.simple import MQTTClient

led = machine.Pin("LED", machine.Pin.OUT)

wlan = network.WLAN(network.STA_IF)
wlan.active(True)
wlan.connect("${SSID}", "${PW}")
while not wlan.isconnected():
    time.sleep(0.5)

def on_message(topic, msg):
    text = msg.decode().strip().upper()
    print("Topic:", topic.decode(), "| Msg:", text)
    if text == "ON":
        led.value(1)
    elif text == "OFF":
        led.value(0)

client = MQTTClient("breadbot_02", "${BROKER}")
client.set_callback(on_message)
client.connect()
client.subscribe(b"pico/led")

while True:
    client.check_msg()
    time.sleep(0.05)`;

const RULES = 'Three golden rules for umqtt.simple: (1) every Pico needs a unique client ID or Mosquitto kicks them off in a reconnect loop, (2) call client.set_callback(...) before client.connect(), (3) pass b"bytes" to publish() and subscribe(), and call .decode() inside your callback.';

const DG = {
    wifi: SV(135, PICO(120, []) + BOX(310, 10, 100, 100, 'Raspberry Pi', 'hotspot 10.42.0.1') + '<path d="M110 100H310" stroke-dasharray="4 6"/><path d="M199.4 89.4Q210 80.6 220.6 89.4M188.8 78.8Q210 61.2 231.2 78.8M178.2 68.2Q210 41.8 241.8 68.2"/><circle cx="210" cy="100" r="3" fill="currentColor"/>' + T(210, 126, 'SSID + password', 'middle', 10)),
    blink: SV(125, '<rect x="60" y="20" width="300" height="70" rx="8"/><rect x="40" y="40" width="20" height="30"/><rect x="190" y="35" width="50" height="40"/>' + T(215, 60, 'chip', 'middle', 11) + '<circle cx="310" cy="45" r="7" fill="#e05340" fill-opacity=".7"/><path d="M322 38l10-8M324 48l12-6"/>' + T(310, 72, 'onboard LED', 'middle', 10) + T(50, 90, 'USB', 'middle', 10) + T(210, 112, 'No wiring: Pin("LED") is built into the board', 'middle', 10)),
    button: SV(190, PICO(190, [[40, 'GP14 (pin 19)'], [100, 'GP15 (pin 20)'], [160, 'GND (pin 18)']]) + '<path d="M110 40H170M210 40H240V160M110 160H290M170 40L204 22"/><circle cx="170" cy="40" r="3.5" fill="currentColor"/><circle cx="210" cy="40" r="3.5" fill="currentColor"/><circle cx="240" cy="160" r="3.5" fill="currentColor"/><path d="M110 100h20"/><path d="' + RES(130, 100) + 'H290V118"/>' + LED(290, 118).replace(/M\d+ 144h28/, 'M276 144h28') + '<path d="M290 144V160"/>' + T(190, 62, 'button', 'middle', 10) + T(168, 86, '330 ohm', 'middle', 10) + T(306, 156, 'red LED', 'start', 11)),
    timer: SV(120, '<path d="M20 70H400"/><path d="' + Array.from({ length: 32 }, (_, i) => `M${20 + i * 12} 66v8`).join('') + '" stroke-width="1.5"/><path d="M104 70V40M224 70V40M344 70V40"/>' + T(104, 32, 'task', 'middle', 11) + T(224, 32, 'task', 'middle', 11) + T(344, 32, 'task', 'middle', 11) + T(164, 56, '2000 ms', 'middle', 10) + T(284, 56, '2000 ms', 'middle', 10) + T(210, 104, 'Each small tick is one pass of the loop checking the clock', 'middle', 10)),
    temp: SV(135, '<rect x="10" y="10" width="400" height="90" rx="8"/>' + T(210, 28, 'Pico WH chip, no external parts', 'middle', 11) + BOX(25, 42, 95, 40, 'temp sensor') + BOX(160, 42, 70, 40, 'ADC 4') + BOX(270, 42, 60, 40, 'volts') + BOX(350, 42, 50, 40, 'deg C') + AR(120, 62, 160) + AR(230, 62, 270) + AR(330, 62, 350) + T(210, 124, '27 - (volts - 0.706) / 0.001721', 'middle', 10)),
    mqtt: SV(140, BOX(10, 20, 100, 70, 'Pico WH', 'breadbot_01') + BOX(160, 20, 100, 70, 'Pi broker', 'Mosquitto 1883') + BOX(310, 20, 100, 70, 'laptop or Pi', 'mosquitto_pub') + AR(110, 40, 160) + AR(160, 70, 110) + AR(310, 40, 260) + AR(260, 70, 310) + T(10, 114, 'Pico publishes team1/sensor/telemetry', 'start', 10) + T(10, 130, 'Pico subscribes to team1/actuator/cmd', 'start', 10)),
    servo: SV(190, PICO(190, [[50, 'GP16 (pin 21)'], [100, 'VBUS (pin 40)'], [150, 'GND (pin 38)']]) + WIRE(50, '#f0a830') + WIRE(100, '#e05340') + WIRE(150, 'currentColor') + '<rect x="300" y="30" width="100" height="140" rx="8"/><circle cx="365" cy="100" r="16"/>' + T(350, 22, 'Servo', 'middle', 11) + T(205, 44, 'signal (orange)', 'middle', 10) + T(205, 94, '5V (red)', 'middle', 10) + T(205, 144, 'GND (brown)', 'middle', 10)),
    lcd: SV(190, PICO(190, [[40, 'GP0 (pin 1)'], [80, 'GP1 (pin 2)'], [120, 'VBUS (pin 40)'], [160, 'GND (pin 38)']]) + WIRE(40, '#477aff') + WIRE(80, '#f0a830') + WIRE(120, '#e05340') + WIRE(160, 'currentColor') + '<rect x="300" y="20" width="100" height="160" rx="8"/>' + T(308, 44, 'SDA', 'start', 10) + T(308, 84, 'SCL', 'start', 10) + T(308, 124, 'VCC', 'start', 10) + T(308, 164, 'GND', 'start', 10) + '<rect x="340" y="78" width="52" height="26" rx="3"/>' + T(366, 96, 'LCD', 'middle', 11)),
    i2c: SV(190, PICO(190, [[40, '3V3 (pin 36)'], [80, 'GP4 (pin 6)'], [120, 'GP5 (pin 7)'], [160, 'GND (pin 38)']]) + WIRE(40, '#e05340') + WIRE(80, '#477aff') + WIRE(120, '#f0a830') + WIRE(160, 'currentColor') + '<rect x="300" y="20" width="100" height="160" rx="8"/>' + T(308, 44, 'VCC', 'start', 10) + T(308, 84, 'SDA', 'start', 10) + T(308, 124, 'SCL', 'start', 10) + T(308, 164, 'GND', 'start', 10) + T(360, 104, 'I2C', 'middle', 11))
};

const CARDS = [
    ['Serial Console', [
        ['Enable UART', [
            n('A serial console lets you log in to a headless Pi 3B+ with no network, no monitor and no keyboard. Edit two files, then reboot once.'),
            h('1. Enable the UART'),
            c('sudo nano /boot/firmware/config.txt'),
            n('Add this line at the bottom, under [all]. On older images the file is /boot/config.txt.'),
            c('enable_uart=1'),
            h('2. Turn on the serial console'),
            c('sudo nano /boot/firmware/cmdline.txt'),
            n('Add this at the very start of the line, followed by a space:'),
            c('console=serial0,115200'),
            n('cmdline.txt must stay ONE single line, with a single space between options. Do not press Enter. A line break stops the Pi booting cleanly.'),
            h('3. Reboot once, after both files are saved'),
            c('sudo reboot'),
            h('4. Verify after the reboot'),
            c('ls -l /dev/serial0'),
            n('It should show a link to a serial device such as ttyS0 or ttyAMA0.')
        ]],
        ['Wiring', [
            ['d', uartSvg()],
            t(['Pi 3B+ pin', 'Adapter pin'], [
                ['Pin 6 (GND)', 'GND'],
                ['Pin 8 (GPIO14, TXD)', 'RX'],
                ['Pin 10 (GPIO15, RXD)', 'TX']
            ]),
            n('Three wires only. Transmit goes to receive, so TX and RX cross. Leave the adapter VCC, 3.3V and 5V pin unconnected, because the Pi powers itself. Use an adapter with 3.3V logic, since Pi GPIO pins are not 5V tolerant.')
        ]],
        ['Connect', [
            h('Install screen on the laptop'),
            l('sudo apt update && sudo apt install screen'),
            h('Find the adapter'),
            l('ls /dev/ttyUSB*\ndmesg | grep tty'),
            h('Connect at 115200 baud'),
            l('screen /dev/ttyUSB0 115200'),
            n('If the screen stays blank after connecting, press Enter once to wake the login prompt. Log in with the username and password you set in Imager.'),
            h('Open a Pico REPL the same way'),
            l('screen /dev/ttyACM0 115200'),
            n('A USB-to-TTL adapter appears as /dev/ttyUSB0. A Pico appears as /dev/ttyACM0.')
        ]],
        ['Screen Keys', [
            t(['Keys', 'Action'], [
                ['Ctrl+A, then K, then Y', 'Kill the current session and exit'],
                ['Ctrl+A, then \\', 'Kill all windows and quit screen'],
                ['Ctrl+A, then D', 'Detach: leave the session running in the background']
            ], 'l'),
            h('List and rejoin sessions'),
            l('screen -ls\nscreen -r'),
            n('After a detach the serial port stays in use until you rejoin and quit, or kill the session.')
        ]],
        ['tmux', [
            n('tmux splits one terminal into panes, so you can watch the serial console and the MQTT traffic at the same time. It runs on the laptop or on the Pi. Ctrl+B is the prefix: press Ctrl+B, let go, then press the next key.'),
            h('Start a session'),
            pl('tmux'),
            pl('tmux new -s lab'),
            t(['Keys', 'Action'], [
                ['Ctrl+B, then "', 'Split into a top pane and a bottom pane'],
                ['Ctrl+B, then %', 'Split into a left pane and a right pane'],
                ['Ctrl+B, then Up or Down arrow', 'Move between the top and bottom panes'],
                ['Ctrl+B, then Left or Right arrow', 'Move between side by side panes'],
                ['Ctrl+B, then o', 'Jump to the next pane'],
                ['Ctrl+B, then x', 'Close the current pane (answer y)'],
                ['Ctrl+B, then d', 'Detach and leave the session running']
            ], 'pl'),
            h('Move between panes from the command line'),
            pl('tmux select-pane -U\ntmux select-pane -D'),
            h('List and rejoin sessions'),
            pl('tmux ls\ntmux attach -t lab'),
            h('Close one session, or everything'),
            pl('tmux kill-session -t lab\ntmux kill-server'),
            n('kill-server ends every tmux session and every program running inside them.'),
            h('Example: serial console on top, MQTT traffic below'),
            n('Start tmux and type this in the top pane:'),
            l('screen /dev/ttyUSB0 115200'),
            n('Press Ctrl+B then " , move down, and type this in the new pane:'),
            pl(`mosquitto_sub -h ${BROKER} -t "#" -v`)
        ]],
        ['Fixes', [
            h('Cannot open line /dev/ttyUSB0: Permission denied'),
            l('sudo usermod -a -G dialout $USER'),
            n('Log out and back in so the new group applies.'),
            h('Cannot open line: Device or resource busy'),
            l('screen -ls\nscreen -r'),
            n('An earlier screen session is still attached. Rejoin it and quit with Ctrl+A, K, Y.'),
            h('Blank screen or garbage'),
            n('Press Enter once. Then check that TX and RX are crossed, that the speed is 115200, and that the adapter is set to 3.3V.'),
            h('The Pi stopped booting after editing cmdline.txt'),
            n('Put the SD card in the laptop and open cmdline.txt in the boot partition. Make sure everything is on one line, with console=serial0,115200 and the original options separated by spaces.')
        ]]
    ]],
    ['Pi Basics', [
        ['New Pi', [
            h('One time, on your laptop or PC'),
            t(['Step', 'What to do'], [
                ['1. Install Imager', 'Download Raspberry Pi Imager and insert a microSD card (16 GB or larger).'],
                ['2. Device and OS', 'Choose your Pi model, then Raspberry Pi OS (or Raspberry Pi OS Lite if you only want the command line).'],
                ['3. Settings', 'Click Next, then Edit Settings. Set the username and password, join an internet Wi-Fi network (needed once to download packages).'],
                ['4. Write and boot', 'Click Yes to flash, put the card in the Pi and connect power (5V, 2.5A or better).']
            ])
        ]],
        ['Power', [
            h('Safe shutdown (wait for the green ACT LED to stop)'),
            c('sudo shutdown -h now'),
            h('Reboot'),
            c('sudo reboot'),
            n('Always shut down in software before pulling power, or the SD card can corrupt.')
        ]],
        ['Services', [
            n('systemctl starts, stops and checks the background services (daemons) on the Pi, such as mosquitto and ssh. Replace NAME with the service.'),
            t(['Command', 'Action'], [
                ['sudo systemctl status NAME', 'Running or not, plus the latest log lines'],
                ['systemctl is-active NAME', 'One word: active or inactive'],
                ['systemctl is-enabled NAME', 'Starts at boot: enabled or disabled'],
                ['sudo systemctl start NAME', 'Start it now (not at boot)'],
                ['sudo systemctl stop NAME', 'Stop it now (it returns at next boot if enabled)'],
                ['sudo systemctl restart NAME', 'Stop and start again, for example after editing a config'],
                ['sudo systemctl enable NAME', 'Start at every boot (does not start it now)'],
                ['sudo systemctl enable --now NAME', 'Start at every boot and start it right now'],
                ['sudo systemctl disable NAME', 'Stop starting at boot (leaves it running now)'],
                ['sudo systemctl disable --now NAME', 'Stop it now and stop it starting at boot'],
                ['systemctl list-units --type=service --state=running', 'Everything currently running'],
                ['sudo journalctl -u NAME -n 20 -f', 'Follow the service log live']
            ], 'p'),
            n('enable on its own needs a service name after it. A command with no NAME does nothing useful.'),
            h('Keep SSH switched off'),
            c('sudo systemctl disable --now ssh'),
            h('Confirm it is off'),
            c('systemctl is-enabled ssh\nsudo systemctl status ssh'),
            n('Expect disabled and inactive. With SSH off, the Serial Console card is the way in to a headless Pi. If SSH answers again after a reboot, also check systemctl is-enabled ssh.socket.')
        ]],
        ['Boot Mode', [
            h('Boot to the command line (saves about 400MB of RAM)'),
            c('sudo raspi-config nonint do_boot_behaviour B2\nsudo reboot'),
            h('Restore the desktop at boot'),
            c('sudo raspi-config nonint do_boot_behaviour B4\nsudo reboot'),
            h('Start the desktop from the command line'),
            c('startx'),
            c('sudo systemctl start lightdm'),
            n('If startx fails on a newer image (Pi 4, Pi 5), use the lightdm command.')
        ]],
        ['Nano', [
            h('Open or create a file'),
            c('nano script_name.py'),
            t(['Keys', 'Action'], [
                ['Ctrl+O, Enter', 'Save (write out)'],
                ['Ctrl+X', 'Exit'],
                ['Ctrl+W', 'Search'],
                ['Ctrl+K', 'Cut the whole line'],
                ['Ctrl+U', 'Paste the cut text'],
                ['Ctrl+_', 'Go to a line number']
            ])
        ]],
        ['System Info', [
            h('Pi model'),
            c('cat /proc/device-tree/model'),
            h('IP address'),
            c('hostname -I'),
            h('CPU temperature'),
            c('vcgencmd measure_temp'),
            h('Memory and disk'),
            c('free -h\ndf -h')
        ]]
    ]],
    ['Network', [
        ['Hotspot', [
            h('Start a private lab hotspot (no router needed)'),
            c(`sudo nmcli device wifi hotspot ifname wlan0 ssid "${SSID}" password "${PW}"`),
            h('Check active connections'),
            c('nmcli connection show --active'),
            h('Stop the hotspot and rejoin normal Wi-Fi'),
            c(`sudo nmcli connection down Hotspot\nsudo nmcli connection up "${HOME}"`),
            n(`The Pi is always ${BROKER} on its own hotspot. Use that as BROKER_IP.`)
        ]],
        ['Connections', [
            h('Scan for nearby Wi-Fi networks'),
            c('sudo nmcli device wifi list'),
            c('sudo nmcli device wifi list --rescan yes'),
            h('List every saved connection'),
            c('sudo nmcli connection show'),
            h('Show only the active ones'),
            c('sudo nmcli connection show --active'),
            h('Bring a connection up or down'),
            c('sudo nmcli connection up "NAME"\nsudo nmcli connection down "NAME"'),
            h('Show the state of each network device'),
            c('nmcli device status'),
            h('Join a normal Wi-Fi network once'),
            c(`sudo nmcli device wifi connect "${HOME}" password "YOUR_PASSWORD"`),
            h('Turn the Wi-Fi radio off or on'),
            c('sudo nmcli radio wifi off\nsudo nmcli radio wifi on'),
            n('NAME is the connection name shown in the first column of nmcli connection show, for example Hotspot or Hotspot-1. It is not always the same as the Wi-Fi network name.')
        ]],
        ['Edit Profiles', [
            h('Rename a connection'),
            c('sudo nmcli connection modify "OLD_NAME" connection.id "NEW_NAME"'),
            h('Change the Wi-Fi network name (SSID)'),
            c('sudo nmcli connection modify "NEW_NAME" 802-11-wireless.ssid "NEW_SSID"'),
            h('Change the Wi-Fi password'),
            c('sudo nmcli connection modify "NEW_NAME" wifi-sec.psk "NEW_PASSWORD"'),
            h('Apply the change by cycling the connection'),
            c('sudo nmcli connection down "NEW_NAME"\nsudo nmcli connection up "NEW_NAME"'),
            n('Changes to a saved connection only take effect after it is brought down and up again. If you change the hotspot name or password, update the SSID and password in every Pico script too.'),
            h('Start a connection at boot, and rank it above others'),
            c('sudo nmcli connection modify "NAME" connection.autoconnect yes connection.autoconnect-priority 100'),
            h('Check autoconnect and priority for every connection'),
            c('nmcli -f NAME,TYPE,AUTOCONNECT,AUTOCONNECT-PRIORITY connection show'),
            h('Delete a saved connection'),
            c('sudo nmcli connection delete "NAME"'),
            n('Deleting the hotspot profile removes its settings. Create it again from the Hotspot tab if you need it back.')
        ]],
        ['Channel and Range', [
            h('See which channels nearby networks use'),
            c('nmcli device wifi list'),
            h('Start the hotspot on a chosen channel (1, 6 or 11)'),
            c(`sudo nmcli device wifi hotspot ifname wlan0 ssid "${SSID}" band bg channel 6 password "${PW}"`),
            h('Change the channel of an existing hotspot'),
            c('sudo nmcli connection modify Hotspot 802-11-wireless.band bg 802-11-wireless.channel 6\nsudo nmcli connection down Hotspot\nsudo nmcli connection up Hotspot'),
            n('The Pico WH only uses 2.4GHz, so pick the channel with the fewest nearby networks. Keep the Pi in the open, near the middle of the room, away from phone hotspots.'),
            n('While the Pi runs the hotspot its Wi-Fi has no internet. Plug in Ethernet if you need to install packages during class.')
        ]],
        ['Multiple Pis', [
            h('Give each Pi its own hotspot name and hostname'),
            c(`sudo hostnamectl set-hostname lab-a\nsudo nmcli device wifi hotspot ifname wlan0 con-name Hotspot-A ssid "${SSID}-A" password "${PW}"`),
            h('Start the hotspot automatically at boot'),
            c('sudo nmcli connection modify Hotspot-A connection.autoconnect yes'),
            h('Stop or restart it by name'),
            c('sudo nmcli connection down Hotspot-A\nsudo nmcli connection up Hotspot-A'),
            n(`Every Pi is ${BROKER} on its own hotspot, so there is no clash. A Pico picks its Pi by the SSID and password in its script, so moving a Pico to another Pi means changing only those two values.`),
            n('Client IDs only need to be unique on one broker. Use different channels (1, 6, 11) for hotspots in the same room.')
        ]],
        ['Web Server', [
            h('Serve the current folder'),
            c('python3 -m http.server 8000'),
            n(`Browse to http://${BROKER}:8000 from any device on the hotspot. Press Ctrl+C to stop.`)
        ]]
    ]],
    ['Mosquitto', [
        ['Install', [
            h('Install the broker and the command line clients'),
            c('sudo apt update && sudo apt install -y mosquitto mosquitto-clients'),
            h('Allow anonymous access on port 1883 (local lab only)'),
            c('echo -e "listener 1883\\nallow_anonymous true" | sudo tee /etc/mosquitto/conf.d/local.conf\nsudo systemctl restart mosquitto'),
            h('Make sure it starts at every boot'),
            c('sudo systemctl enable --now mosquitto\nsystemctl is-enabled mosquitto'),
            n('The apt install usually enables the broker already, and is-enabled should print enabled. The enable command is safe to run again.')
        ]],
        ['Admin', [
            t(['Command', 'Purpose'], [
                ['sudo systemctl status mosquitto', 'Is the broker running or crashed'],
                ['systemctl is-active mosquitto', 'One word answer: active or not'],
                ['sudo systemctl restart mosquitto', 'Reload after config changes'],
                ['sudo systemctl enable --now mosquitto', 'Start at every boot and start it right now'],
                ['systemctl is-enabled mosquitto', 'enabled means it starts at boot'],
                ['sudo systemctl disable --now mosquitto', 'Stop it and stop it starting at boot'],
                ['sudo journalctl -u mosquitto -n 20 -f', 'Follow live connection and error logs'],
                ['ss -tulpn | grep 1883', 'Check the broker is listening on 1883']
            ], 'p')
        ]],
        ['Subscribe', [
            t(['Command', 'Purpose'], [
                [`mosquitto_sub -h ${BROKER} -t "#" -v`, 'Every topic, printing topic and message'],
                [`mosquitto_sub -h ${BROKER} -t "team1/+" -v`, 'One level wildcard (team1/sensor, team1/led)'],
                [`mosquitto_sub -h ${BROKER} -t "class/estop"`, 'One specific topic'],
                [`mosquitto_sub -h ${BROKER} -t "#" -C 5`, 'Exit after 5 messages']
            ], 'pl'),
            n('Use localhost instead of the IP when running on the Pi itself.')
        ]],
        ['Publish', [
            t(['Command', 'Purpose'], [
                [`mosquitto_pub -h ${BROKER} -t "pico/led" -m "ON"`, 'Send a text command'],
                [`mosquitto_pub -h ${BROKER} -t "pico/led" -m "OFF"`, 'Turn the actuator off'],
                [`mosquitto_pub -h ${BROKER} -t "class/estop" -m "STOP" -r`, 'Retained message, new subscribers get it at once'],
                [`mosquitto_pub -h ${BROKER} -t "class/estop" -n -r`, 'Clear a retained topic']
            ], 'pl')
        ]]
    ]],
    ['mpremote', [
        ['Install', [
            h('Install on the Pi'),
            c('sudo apt install -y micropython-mpremote'),
            h('Or, if the package is missing'),
            c('pipx install mpremote')
        ]],
        ['Find and Select', [
            h('List connected boards and their serial IDs'),
            c('mpremote devs'),
            t(['Selector', 'Target'], [
                ['mpremote a0 ...', '1st Pico (/dev/ttyACM0)'],
                ['mpremote a1 ...', '2nd Pico (/dev/ttyACM1)'],
                ['mpremote connect /dev/ttyACM2 ...', 'A specific port'],
                ['mpremote connect id:<serial> ...', 'A specific board by hardware ID']
            ], 'p')
        ]],
        ['Run and Flash', [
            t(['Command', 'Action'], [
                ['mpremote a0 run test.py', 'Run in RAM only, main.py untouched'],
                ['mpremote a0 cp node.py :main.py + reset', 'Save as main.py and reboot, runs on every power up'],
                ['mpremote a1 run receiver.py &', 'Run on a second Pico in the background'],
                ['mpremote a0 soft-reset', 'Restart the MicroPython runtime']
            ], 'p')
        ]],
        ['Files and Packages', [
            t(['Command', 'Action'], [
                ['mpremote a0 ls', 'List files on the Pico'],
                ['mpremote a0 cat :main.py', 'Print main.py from the Pico'],
                ['mpremote a0 rm :main.py', 'Delete main.py, stops auto run'],
                ['mpremote a0 mip install umqtt.simple', 'Install the MQTT library']
            ], 'p'),
            n('Installing packages needs internet. The lab hotspot has none, so install while on normal Wi-Fi.')
        ]],
        ['REPL', [
            h('Open the serial console'),
            c('mpremote a0 connect'),
            t(['Keys', 'Action'], [
                ['Ctrl+C', 'Stop the running script'],
                ['Ctrl+D', 'Soft reboot'],
                ['Ctrl+]', 'Exit back to the Pi shell']
            ])
        ]]
    ]],
    ['Pico', [
        ['Provision a Pico', [
            t(['Step', 'What to do'], [
                ['1. BOOTSEL', 'Hold the white BOOTSEL button while plugging the Pico in by USB, then release. A drive named RPI-RP2 appears.'],
                ['2. Firmware', 'Drag the matching MicroPython .uf2 onto the drive: RPI_PICO_W for a Pico WH, RPI_PICO2_W for a Pico 2 W. The board reboots by itself.'],
                ['3. Check', 'Plug it into the Pi and run the command below.'],
                ['4. MQTT library', 'Install umqtt.simple while the Pi has internet.']
            ]),
            c('mpremote devs\nmpremote a0 mip install umqtt.simple')
        ]],
        ['Wi-Fi', [
            ['d', DG.wifi],
            m(WIFI)
        ]],
        ['Blink', [
            ['d', DG.blink],
            h('Blink the onboard LED'),
            m('import machine, time\n\nled = machine.Pin("LED", machine.Pin.OUT)\n\nwhile True:\n    led.toggle()\n    time.sleep(0.5)')
        ]],
        ['LED Circuit', [
            ['d', DIAGRAM],
            n('Parts: 1 red LED, 1 resistor (220 to 330 ohm), 2 jumper wires. The long leg (anode) faces the resistor and the short leg (cathode) goes to GND.'),
            m('import machine, time\n\nled = machine.Pin(15, machine.Pin.OUT)\n\nwhile True:\n    led.value(1)\n    time.sleep(0.5)\n    led.value(0)\n    time.sleep(0.5)')
        ]],
        ['Button', [
            ['d', DG.button],
            n('Wire the button between GP14 and any GND pin. The internal pull up makes a press read 0.'),
            m('import machine\n\nbtn = machine.Pin(14, machine.Pin.IN, machine.Pin.PULL_UP)\nled = machine.Pin(15, machine.Pin.OUT)\n\nwhile True:\n    led.value(1 if btn.value() == 0 else 0)')
        ]],
        ['Fade', [
            ['d', DIAGRAM],
            n('PWM dims the LED on GP15. Duty runs from 0 to 65535.'),
            m('import machine, time\n\npwm = machine.PWM(machine.Pin(15))\npwm.freq(1000)\n\nwhile True:\n    for d in range(0, 65536, 1024):\n        pwm.duty_u16(d)\n        time.sleep(0.02)\n    for d in range(65535, -1, -1024):\n        pwm.duty_u16(d)\n        time.sleep(0.02)')
        ]],
        ['Timer', [
            ['d', DG.timer],
            n('Never use time.sleep(5) in a main loop. Check time.ticks_ms() so the Pico can still handle messages.'),
            m('import time\n\nlast = time.ticks_ms()\ninterval_ms = 2000\n\nwhile True:\n    now = time.ticks_ms()\n    if time.ticks_diff(now, last) >= interval_ms:\n        last = now\n        print("Periodic task ran without blocking")\n    time.sleep(0.05)')
        ]],
        ['Temperature', [
            ['d', DG.temp],
            n('Reads the temperature sensor built into the Pico.'),
            m('import machine, time\n\nadc = machine.ADC(4)\n\nwhile True:\n    volts = adc.read_u16() * 3.3 / 65535\n    print(round(27 - (volts - 0.706) / 0.001721, 1), "C")\n    time.sleep(1)')
        ]],
        ['MQTT Publish', [
            ['d', DG.mqtt],
            n('Sensor edge node: connects to the broker and publishes a reading every 2 seconds. Topics and payloads must be bytes, so prefix strings with b or call .encode().'),
            m(PUBCODE),
            n(RULES)
        ]],
        ['MQTT Subscribe', [
            ['d', DG.mqtt],
            n('Actuator edge node: the callback runs whenever a message arrives, and check_msg() polls for packets without freezing the Pico.'),
            m(SUBCODE),
            n(RULES)
        ]],
        ['MQTT Two-Way', [
            ['d', DG.mqtt],
            n('Every Pico needs a unique CLIENT_ID. Duplicates make Mosquitto disconnect the boards over and over.'),
            m(`import network, time, machine
from umqtt.simple import MQTTClient

WIFI_SSID, WIFI_PASS, BROKER_IP = "${SSID}", "${PW}", "${BROKER}"
CLIENT_ID = "breadbot_01"
TOPIC_SUB = b"team1/actuator/cmd"
TOPIC_PUB = b"team1/sensor/telemetry"

led = machine.Pin("LED", machine.Pin.OUT)

wlan = network.WLAN(network.STA_IF)
wlan.active(True)
wlan.connect(WIFI_SSID, WIFI_PASS)
while not wlan.isconnected():
    time.sleep(0.5)

def on_message(topic, msg):
    cmd = msg.decode().strip().upper()
    print("Received on", topic.decode(), "->", cmd)
    if cmd == "ON":
        led.value(1)
    elif cmd == "OFF":
        led.value(0)

client = MQTTClient(CLIENT_ID, BROKER_IP, keepalive=30)
client.set_callback(on_message)
client.connect()
client.subscribe(TOPIC_SUB)
client.publish(TOPIC_PUB, b'{"status": "ONLINE"}')

last = time.ticks_ms()
while True:
    try:
        client.check_msg()
        if time.ticks_diff(time.ticks_ms(), last) >= 5000:
            client.publish(TOPIC_PUB, b'{"status": "HEARTBEAT"}')
            last = time.ticks_ms()
        time.sleep(0.05)
    except OSError:
        time.sleep(2)
        machine.reset()`)
        ]],
        ['Servo', [
            ['d', DG.servo],
            n('Signal wire on GP16, 50Hz PWM. Angle runs from 0 to 180 degrees.'),
            m('import machine\n\nservo = machine.PWM(machine.Pin(16))\nservo.freq(50)\n\ndef set_angle(angle):\n    servo.duty_u16(int(1638 + (angle / 180) * 6554))\n\nset_angle(90)')
        ]],
        ['I2C Scan', [
            ['d', DG.i2c],
            n('GP4 is SDA and GP5 is SCL.'),
            m('import machine\n\ni2c = machine.I2C(0, sda=machine.Pin(4), scl=machine.Pin(5), freq=400000)\nprint("Found:", [hex(d) for d in i2c.scan()])')
        ]],
        ['LCD Text', [
            ['d', DG.lcd],
            n('A 1602 LCD with an I2C backpack. SDA goes to GP0 and SCL to GP1, and it runs from the 5V VBUS pin. Find the address with the I2C Scan snippet (often 0x27 or 0x3F) and copy DIYables_LCD_I2C.py onto the Pico first.'),
            c('mpremote a0 cp DIYables_LCD_I2C.py :'),
            m('from machine import I2C, Pin\nfrom DIYables_LCD_I2C import DIYables_LCD_I2C\nimport utime\n\nI2C_ADDR = 0x27\nLCD_ROWS = 2\nLCD_COLS = 16\n\ni2c = I2C(0, sda=Pin(0), scl=Pin(1), freq=400000)\nlcd = DIYables_LCD_I2C(i2c, I2C_ADDR, LCD_ROWS, LCD_COLS)\nlcd.backlight_on()\nlcd.clear()\n\nwhile True:\n    lcd.clear()\n    lcd.set_cursor(0, 0)\n    lcd.print("Hello there")\n    lcd.set_cursor(0, 1)\n    lcd.print("How are you?")\n    utime.sleep(2)\n\n    lcd.clear()\n    lcd.set_cursor(0, 0)\n    lcd.print("Int: ")\n    lcd.print(str(1234))\n    lcd.set_cursor(0, 1)\n    lcd.print("Float: ")\n    lcd.print(str(56.78))\n    utime.sleep(2)'),
            n('set_cursor(column, row) picks where the next print starts. Wrap numbers in str() to print them. A battery pack on VBUS and GND also worked, but unplug it before connecting USB.')
        ]],
        ['LCD Scroll', [
            ['d', DG.lcd],
            n('The screen only shows 16 characters per row, so slide a 16 character window along a longer message. A smaller sleep scrolls faster.'),
            m('from machine import I2C, Pin\nfrom DIYables_LCD_I2C import DIYables_LCD_I2C\nimport utime\n\nCOLS = 16\n\ni2c = I2C(0, sda=Pin(0), scl=Pin(1), freq=400000)\nlcd = DIYables_LCD_I2C(i2c, 0x27, 2, COLS)\nlcd.backlight_on()\nlcd.clear()\nlcd.set_cursor(0, 0)\nlcd.print("Scroll demo")\n\nmsg = "Scrolling text on a tiny screen   "\npadded = " " * COLS + msg\nloop = padded + padded\n\nwhile True:\n    for i in range(len(padded)):\n        lcd.set_cursor(0, 1)\n        lcd.print(loop[i:i + COLS])\n        utime.sleep_ms(300)')
        ]]
    ]],
    ['Components', PARTS.map(x => [x.name, [['d', x.svg], n(x.note), m(x.code)]])],
    ['Pico W Pinout', [
        ['Diagram', [
            ['d', picoSvg()],
            n('The Pico W and the Pico 2 W have the same pins in the same places. The only changes are the chip (RP2040 or RP2350) and the printing on the board. Pin numbers are the physical pins counted down the left side and back up the right side from the USB end.'),
            n('Every GPIO pin can also do PWM. Each pin lists only its default I2C, SPI and UART choices, and many pins can be moved to other buses in software.')
        ]],
        ['Buses', [
            t(['Bus', 'Pins (GP numbers)'], [
                ['I2C0 SDA / SCL', 'GP0 / GP1, GP4 / GP5, GP8 / GP9, GP12 / GP13, GP16 / GP17, GP20 / GP21'],
                ['I2C1 SDA / SCL', 'GP2 / GP3, GP6 / GP7, GP10 / GP11, GP14 / GP15, GP18 / GP19, GP26 / GP27'],
                ['UART0 TX / RX', 'GP0 / GP1, GP12 / GP13, GP16 / GP17'],
                ['UART1 TX / RX', 'GP4 / GP5, GP8 / GP9'],
                ['SPI0 RX, CSn, SCK, TX', 'GP0 to GP3, GP4 to GP7, GP16 to GP19'],
                ['SPI1 RX, CSn, SCK, TX', 'GP8 to GP11, GP12 to GP15'],
                ['ADC0, ADC1, ADC2', 'GP26, GP27, GP28 (pins 31, 32, 34)']
            ]),
            n('The snippets in this reference use I2C0 on GP0 / GP1 (LCD), I2C0 on GP4 / GP5 (I2C scan), PWM on GP15 and GP16, and the internal temperature sensor on ADC4.')
        ]],
        ['Power and Rules', [
            t(['Pin', 'What it does'], [
                ['VBUS (pin 40)', '5V straight from the USB port, only present when USB is plugged in'],
                ['VSYS (pin 39)', 'Main power input for the board, also where a battery pack connects'],
                ['3V3(OUT) (pin 36)', 'The 3.3V supply for small sensors and displays'],
                ['3V3_EN (pin 37)', 'Pull to GND to switch the 3.3V supply off'],
                ['RUN (pin 30)', 'Pull to GND to reset the board'],
                ['ADC_VREF, AGND', 'Clean reference and ground for analog readings']
            ]),
            n('All GPIO pins are 3.3V only and are not 5V tolerant. Never connect a 5V signal straight to a GPIO pin.'),
            n('Use a resistor in series with every LED. Servos and motors should have their own supply, not the 3V3(OUT) pin.'),
            n('On the Pico W the onboard LED is not on a normal GPIO pin. It is driven through the wireless chip, which is why the code uses machine.Pin("LED").'),
            n('GP23, GP24, GP25 and GP29 are used by the wireless chip and are not on the header.')
        ]]
    ]],
    ['Pi 3B+ Pinout', [
        ['Diagram', [
            ['d', piSvg()],
            n('Physical pin numbers, as printed on the diagram, count along the header with the odd pins on the inside row and the even pins on the edge row. GPIO numbers are the BCM numbers that gpiozero and most libraries use.')
        ]],
        ['Buses', [
            t(['Bus', 'Pins (physical)'], [
                ['I2C1 SDA / SCL', '3 (GPIO2) / 5 (GPIO3)'],
                ['UART TXD / RXD', '8 (GPIO14) / 10 (GPIO15)'],
                ['SPI0 MOSI, MISO, SCLK', '19 (GPIO10), 21 (GPIO9), 23 (GPIO11)'],
                ['SPI0 CE0, CE1', '24 (GPIO8), 26 (GPIO7)'],
                ['SPI1 MISO, MOSI, SCLK', '35 (GPIO19), 38 (GPIO20), 40 (GPIO21)'],
                ['PWM0', '12 (GPIO18), 32 (GPIO12)'],
                ['PWM1', '33 (GPIO13), 35 (GPIO19)'],
                ['HAT ID EEPROM', '27 (GPIO0), 28 (GPIO1), reserved, do not use']
            ]),
            h('Turn on I2C and SPI'),
            c('sudo raspi-config nonint do_i2c 0\nsudo raspi-config nonint do_spi 0'),
            h('Look for I2C devices on bus 1'),
            c('sudo apt install -y i2c-tools\ni2cdetect -y 1')
        ]],
        ['Power and Rules', [
            t(['Pins', 'What they do'], [
                ['1, 17 (3.3V)', 'Small current only, for sensors and displays'],
                ['2, 4 (5V)', 'Wired straight to the power input, so never connect them to a GPIO pin'],
                ['6, 9, 14, 20, 25, 30, 34, 39 (GND)', 'Ground, any of them will do']
            ]),
            n('All GPIO pins are 3.3V logic and are not 5V tolerant. A 5V signal on a GPIO pin can damage the board.'),
            n('Use a resistor in series with every LED, and power motors and servos from their own supply.'),
            n('Pins 6, 8 and 10 are the ones used for the serial console. See the Serial Console card.')
        ]]
    ]]
];

const DEV = { l: 'Linux Laptop', p: 'Raspberry Pi', m: 'MicroPython' };
const tags = d => `<div class="pi-devs">${[...(d || '')].map(k => `<span class="pi-dev pi-dev-${k}">${DEV[k]}</span>`).join('')}</div>`;

const block = ([k, a, b, d]) => {
    if (k === 'h') return `<div class="pi-h">${a}</div>`;
    if (k === 'c') return `<div class="pi-code pi-on-${b[0]}">${tags(b)}<button type="button" class="pi-copy">copy</button><pre>${esc(a)}</pre></div>`;
    if (k === 'n') return `<div class="pi-note">${a}</div>`;
    if (k === 't') return `${d ? `<div class="pi-tablewrap pi-on-${d[0]}">${tags(d)}` : ''}<table class="pi-table"><tr>${a.map(x => `<th>${x}</th>`).join('')}</tr>${b.map(r => `<tr><td><code>${esc(r[0])}</code></td><td>${r[1]}</td></tr>`).join('')}</table>${d ? '</div>' : ''}`;
    return a;
};

const openZoom = svg => {
    let z = 1;
    const o = document.createElement('div');
    o.className = 'pi-zoom';
    o.innerHTML = `<div class="pi-zoom-bar"><button type="button" data-z="out">-</button><span class="pi-zoom-val">100%</span><button type="button" data-z="in">+</button><button type="button" data-z="reset">reset</button><button type="button" data-z="close">close</button></div><div class="pi-zoom-body"><div class="pi-zoom-pane"></div></div>`;
    const pane = o.querySelector('.pi-zoom-pane');
    const val = o.querySelector('.pi-zoom-val');
    const copy = svg.cloneNode(true);
    copy.classList.remove('pi-diagram', 'pi-pinout');
    pane.appendChild(copy);
    const apply = () => { pane.style.width = `${z * 100}%`; val.textContent = `${Math.round(z * 100)}%`; };
    const close = () => { o.remove(); document.removeEventListener('keydown', key); };
    const key = e => { if (e.key === 'Escape') close(); };
    o.addEventListener('click', e => {
        const b = e.target.closest('button');
        if (b) {
            const a = b.dataset.z;
            if (a === 'in') z = Math.min(4, z + 0.25);
            else if (a === 'out') z = Math.max(0.5, z - 0.25);
            else if (a === 'reset') z = 1;
            else close();
            apply();
        } else if (e.target === o) close();
    });
    document.addEventListener('keydown', key);
    document.body.appendChild(o);
    apply();
};

window._registerProject({
    id: 'pi-iot',
    label: 'Raspberry Pi IoT Reference',
    layout: 'responsive',
    cats: ['Tools'],
    thumb: 'pi_iot.svg',
    desc: 'A quick reference for Raspberry Pi command line setup, a private hotspot, the Mosquitto MQTT broker, mpremote, and MicroPython snippets for Pico WH boards, with a circuit or block diagram for every Pico snippet.',
    init(container) {
        let ci = 0, si = 0;

        container.innerHTML = `
            <div class="pi-root">
                <div class="pi-side">${CARDS.map(([name], i) => `<button type="button" class="pi-card" data-i="${i}">${name}</button>`).join('')}</div>
                <div class="pi-main"><div class="pi-legend"><span>Where to run it:</span>${tags('lpm')}</div><div class="pi-subs"></div><div class="pi-view"></div></div>
            </div>`;

        const subs = container.querySelector('.pi-subs');
        const view = container.querySelector('.pi-view');

        const draw = () => {
            qsa('.pi-card', container).forEach((b, i) => b.classList.toggle('active', i === ci));
            subs.innerHTML = CARDS[ci][1].map(([name], i) => `<button type="button" class="pi-sub${i === si ? ' active' : ''}" data-i="${i}">${name}</button>`).join('');
            view.innerHTML = CARDS[ci][1][si][1].map(block).join('');
        };

        container.addEventListener('click', e => {
            const card = e.target.closest('.pi-card');
            const sub = e.target.closest('.pi-sub');
            const copy = e.target.closest('.pi-copy');
            const img = e.target.closest('svg.pi-diagram, svg.pi-pinout');
            if (img) openZoom(img);
            else if (card) { ci = +card.dataset.i; si = 0; draw(); }
            else if (sub) { si = +sub.dataset.i; draw(); }
            else if (copy) {
                try { navigator.clipboard.writeText(copy.nextElementSibling.textContent); } catch (err) { }
                copy.textContent = 'copied';
                setTimeout(() => { copy.textContent = 'copy'; }, 1200);
            }
        });

        draw();
    }
});
