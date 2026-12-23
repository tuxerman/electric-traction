# Two generations of mainstay electric traction: WAP4 vs WAP7

The WAP-7 carries far more electronics than the older WAP-4. The way the loco pilot works with the locomotive has changed fundamentally too.

The two also run on different principles. The WAP-4 is a transformer with an adjustable output, while the WAP-7 is a waveform generator. This guide explains how each locomotive works and what changed between them.

## How the WAP-4 works

The motors can take only so much voltage and so much current. On the WAP-4, keeping them within those limits while the train gathers speed is the loco pilot's job.

### The basic idea

The WAP-4 works as a transformer with a movable tap. Each notch picks a share of the transformer's output voltage and sends it to the motors: notch 16 gives about half, and notch 32 gives all of it.

The motors need direct current, so the supply is rectified and smoothed on the way. Apart from those steps, the motors get the voltage the loco pilot selects.

### From wire to wheels

1. The pantograph, a sprung arm on the roof, collects alternating current (AC) from the overhead wire.
2. A transformer inside the body lowers the voltage.
3. A tap changer sets how much of that voltage goes on to the motors. It has 32 positions, known as notches, and each adds about 32 volts.
4. Rectifiers convert the supply to direct current (DC). They are banks of diodes, which let current pass in one direction only.
5. Smoothing reactors, heavy iron-cored coils under the floor, even out the ripples.
6. Six DC motors turn the wheels.

### Staying within the limits

The WAP-4 has 32 notches, but a loco pilot, as Indian Railways calls its drivers, cannot run straight up through them. Each one puts more voltage on the motors, and the motors have limits.

| What to watch | The limit |
|---|---|
| Motor current | 900 amperes continuously, or 1,000 for up to 10 minutes |
| Motor voltage | 750 volts |
| Grip | The wheels slip if the tractive effort, the pull at the wheels, is more than the rails can hold |

At a standstill, current is the problem. A motor that is barely turning does little to oppose the supply, so even a few notches bring a rush of current. In this guide's [simulator](https://etraction.sriramp.me/drive), taking the fourth notch before the train has moved opens the main breaker and cuts the power.

So the loco pilot takes a notch and watches the ammeter jump. As the train gains speed the current falls back, and only then is there room for another notch. This is repeated all the way up, with an eye on the ammeter, the voltmeters and any sign of wheel slip.

At higher speeds, voltage becomes the limit. From notch 20, the loco pilot can use a second lever, marked MPS, to weaken the motors' magnetic field. That lets more current through without raising the voltage.

### A wheel that springs back

The notches are not marked around the handwheel. It rests at N, for neutral, with a plus on one side and a minus on the other. Turned to plus, it adds one notch and springs back to N. Turned to minus, it takes one away and springs back again.

Holding the wheel over has no further effect. A relay allows one notch for each turn, and the wheel must return to N before the next. A separate indicator on the desk shows which notch the locomotive has reached.

This account is simplified. Loco pilots do all this while also responding to signals and gradients.

This plan is a schematic. The larger equipment is placed according to railway and manufacturer documents, but the order of the smaller cabinets is approximate.

## How the WAP-7 works

The WAP-7 starts with the same 25,000 volts. Fast electronic switches have replaced the tap changer, and computers now keep the motors within their limits.

### The basic idea

The WAP-7 puts a reservoir between the wire and the motors. It keeps a bank of capacitors charged from the overhead supply, then draws on that charge to build a new supply of its own.

This makes it a waveform generator. The loco pilot asks for an amount of tractive effort, or pull at the wheels, and the locomotive creates the waves, at the voltage and frequency, that will produce it.

### From wire to wheels

1. The pantograph collects alternating current (AC) from the overhead wire, as on the WAP-4.
2. A transformer under the floor lowers the voltage. It has no tap changer.
3. Line converters turn the AC into direct current (DC). They use electronic switches called IGBTs and, unlike the WAP-4's diodes, can pass power in both directions.
4. A bank of capacitors, known as the DC link, holds that supply at a steady 2,800 volts or so.
5. Inverters turn the DC back into AC, this time as three overlapping waves. These are the three phases that give this type of locomotive its name.
6. Six induction motors turn the wheels. Their speed follows the frequency of the waves.

### The loco pilot's job

One lever controls both pulling and electric braking. Pushed forward, it asks for tractive effort. Drawn back, it asks for braking effort. Unlike the WAP-4's handwheel, it stays where the loco pilot puts it.

The motors still have limits, but the loco pilot no longer has to guard them. A loco pilot can ask for full tractive effort from a standstill. The computers bring the current up at a safe rate, hold the voltage in range and ease off if the wheels begin to slip.

There are still meters on the desk, but the loco pilot does not have to check them before every change. That leaves more of the loco pilot's attention for the line ahead.

There are two traction converters, labelled SR1 and SR2, and each feeds three motors. If one fails, the locomotive can continue on the other. Select either one on the plan to look inside its cabinet.

This account is simplified. The locomotive also has auxiliary converters, cooling circuits and protection systems. The plan shows where the main ones are.

This plan is a schematic. The larger equipment is placed according to railway and manufacturer documents, but the order of the smaller cabinets is approximate. The WAP-7 is shown with the newer IGBT type of converter.

## The DC link: one steady voltage

Between the overhead wire and the WAP-7's motors sits a bank of capacitors held at about 2,800 volts. It allows the two sides to work independently.

- Supply side: The overhead wire, transformer and line converters. The voltage in the wire rises and falls.
- DC link: Held at about 2,800 volts
- Motor side: The inverters and motors. They draw only on the DC link.

The link works like a reservoir. The line converters keep filling it, and the inverters draw from it to generate the waves that drive the motors. It is a small one, holding only a moment's worth of energy, so it has to be refilled continuously.

The line converters hold the link at its set voltage, and the inverters never deal with the overhead wire directly. As far as the motors are concerned, the supply hardly changes.

Software engineers will recognise the arrangement. The DC link is a decoupling layer, and it works much like a service with a service-level objective, a stated standard that other systems can plan around. As long as the input stays within range, the output holds steady.

There are limits. When the wire drops below about 22.5 kilovolts, the link holds its voltage but the locomotive has less power to offer. Below about 16.5 kilovolts, the converters can no longer regulate the link, and power to the motors is cut.

The WAP-4 has no such buffer. When the voltage in the wire drops, its motors feel it at once.

## Where the energy goes when a train brakes

A motor turned by the wheels becomes a generator, and generating electricity slows the train. The two locomotives do very different things with that power.

The WAP-7 sends it back up the wire. Its inverters turn the motors' output into DC and feed the DC link. The line converters then run in reverse, shaping that DC into AC that matches the overhead supply. This is regenerative braking. One Indian Railways training document puts the energy saving at 16 to 18 per cent.

The WAP-4 cannot do this, because its diodes pass power in only one direction. Its braking energy goes to resistors on the roof and is lost as heat. This is known as rheostatic braking.

On a phone, scroll the drawings sideways to see the whole locomotive. Both locomotives also have air brakes, which are not shown.

## What keeps each locomotive steady

A feedback loop measures something, compares it with a target and makes a correction. Both locomotives depend on one. On the WAP-4, it runs through the loco pilot.

### On the WAP-4

Each notch sets a fixed voltage. But as the motors spin, they generate a voltage of their own that opposes the supply. It rises with speed, so less current flows and the tractive effort, the force that pulls the train, drops away. It falls faster than the current does, because that same current creates the motors' magnetic field.

The next notch restores the current, and the cycle repeats. Plotted against speed, the tractive effort looks like the teeth of a saw. The pattern is easy to see in the [simulator](https://etraction.sriramp.me/drive), in the second chart.

The loco pilot is part of the loop. Take a notch too soon and the current goes past its limit. Wait too long and the train loses tractive effort. All of this happens at human speed: the simulator's automatic loco pilot acts no more than once a second.

### On the WAP-7

| Measured | Adjusted | Switching rate |
|---|---|---|
| DC link voltage | Line converters | 250 times a second |
| Motor speed and current | Inverter voltage and frequency | 100 to 400 times a second |
| Voltage spikes on the DC link | A resistor that burns off the excess | Only when needed |

The loco pilot is now outside the loop, setting the target for tractive effort. These loops hold it and keep the motors within their limits.

The rates shown are how often the power switches operate. The control computers run calculations of their own, at speeds the manual does not give.

## Drive them yourself

Both locomotives pull the same 1,050-tonne train from a standstill to 110 kilometres an hour. Let the computer drive, or take over one of them.

- To watch, leave both loco pilots on Auto and press Start.
- To race, switch one locomotive to Me. The computer drives the other.
- To test them, lower the voltage at the pantograph during a run and see how each one copes.

### What passengers feel

Passengers do not notice the WAP-4's uneven tractive effort. Each notch adds only about 10 to 50 kilonewtons to a train that weighs about 1,160 tonnes with its locomotive, and the extra effort fades over several seconds.

The WAP-4's motors also soften jolts, because their tractive effort drops as soon as the locomotive runs ahead of the train. The WAP-7 holds its tractive effort steady, which is partly why a hard start can feel jerkier.

### Why 20 kV can beat 25 kV

A higher voltage in the wire does not always make the WAP-4 quicker. It also makes each notch a bigger step, so the loco pilot may have to settle for one further below the 750-volt limit.

### What the simulator leaves out

The train is about 1,050 tonnes, or 22 modern LHB coaches, on level track. The automatic loco pilots accelerate as hard as the limits allow, which real loco pilots would not. On the WAP-4, the automatic loco pilot drops a few notches before it uses the weak-field lever. Real loco pilots may do this differently.

The model covers acceleration only and treats all six motors as identical. The motor constants and train resistance are estimates. Real cabs also have brake gauges, a battery meter and many more switches.

### What the loco pilot no longer does

On the WAP-4, the loco pilot has to judge every notch, checking the motor current, the voltage and the grip of the wheels first. On the WAP-7, the loco pilot asks for tractive or braking effort, and the locomotive watches those limits itself.

Good engineering often has this effect. A task that once needed constant attention becomes something people can rely on without thinking about it.

The interactive version, with the simulator, is at https://etraction.sriramp.me/.


## Appendix: what is where

### WAP-4 floor plan

- Rheostatic brake resistors: Banks of resistors that turn braking energy into heat, with a blower to cool them. They work less well at low speed, when the current through them limits the braking effort.
- Compressors: Motor-driven compressors supply air for the brakes. They run on three-phase power from the Arno converter.
- Traction motor blower 1: Forces air down to cool the DC motors on the first bogie.
- Silicon rectifier 1: A bridge of 64 diodes that turns the transformer's AC into DC for the motors. Each block is rated at about 2,700 amperes and 1,050 volts. It has no controls of its own, and a dedicated blower cools it.
- Transformer + tap changer: An oil-cooled transformer that weighs 12.2 tonnes and is rated at about 5,400 kVA. The tap changer sits on top. Its 32 positions raise the motor voltage in steps of about 32 volts, using heavy switches and resistors to move from one to the next.
- Silicon rectifier 2: A second diode bridge, connected in parallel with the first on the AC side.
- Smoothing reactors: Iron-cored coils that smooth the uneven DC from the rectifiers before it reaches the motors. Each is rated at 1,250 volts and 1,050 amperes and has its own blower.
- Contactor & relay panels: Electrically operated switches and relays. They connect the motors, reverse their direction, change over to braking and weaken the motor fields when the loco pilot moves the MPS lever.
- Blower 2 + oil cooling: A second blower for the traction motors, along with the pump and radiator that cool the transformer oil.
- Arno converter: A rotating machine that turns a single-phase 415-volt supply into the three-phase power needed by the blowers and compressors. Many locomotives were later fitted with electronic converters instead.

### WAP-7 floor plan

- Control cubicle SB1: A low-voltage cabinet that holds the first of two vehicle control computers, in a sealed case with a heat exchanger. It also holds the link used when two locomotives work together.
- Aux converter box 1: A 130 kVA electronic converter that supplies 415-volt, three-phase power to the locomotive's own equipment. It can vary the frequency, and the machine-room blowers cool it.
- Compressors & brake panel: The air supply and the panel that controls the air brakes.
- Main transformer: An oil-cooled transformer that hangs under the middle of the locomotive. It has four 1,269-volt windings for traction, two for each converter, along with a 1,000-volt auxiliary winding and a filter winding. The tank also holds coils that help smooth the DC link. Locomotives built to power the coaches have extra windings for that purpose: two in the 7,775 kVA version, each rated at 622.5 kVA and 960 volts. The first of them had a single 945 kVA, 750-volt winding.
- Traction converter SR1: A stainless-steel cabinet that weighs 2.7 tonnes and stands about 2.1 metres tall. It holds everything needed to power the first bogie: line converters, the DC link and the inverters for three motors. The drawing below shows what is inside.
- Traction converter SR2: Identical to SR1, it feeds the three motors on the second bogie. If one converter fails, the locomotive can continue on the other.
- Cooling units & blowers: Radiators and blowers for the transformer oil and the converter coolant, along with the traction motor blowers. Conversions to IGBT equipment reused the radiator section that had cooled the older, oil-filled converters.
- Hotel load converters: Two 500 kVA converters that supply the coaches with 750-volt, three-phase power, an arrangement known as head-on generation. Each coach steps the supply down to 415 volts. The loco pilot turns it on with a switch marked BLHO, and must do so again after each neutral section, a short stretch of wire with no power. Only some WAP-7s have this equipment, and its position on this plan is approximate.
- Aux converter box 2: Two more 130 kVA auxiliary converters and the battery charger. If one of the three converters is taken out of use, the others share its load.
- Control cubicle SB2: The second vehicle control computer. It acts as a backup and can take over from the first.

### WAP-7 traction converter cabinet

- Crowbar resistor: A 2.5-ohm resistor on the roof of the cabinet, cooled by the surrounding air. It switches on when the DC link voltage spikes, for example when the wheels slip or the pantograph bounces. It can absorb about one megajoule each time, but needs at least 10 minutes to cool after two or three uses in a row. It also drains the DC link at shutdown. It is not used for braking.
- DC-link capacitors: The DC link itself: a bank of large capacitors held at about 2,800 volts. It is the buffer between the line converters and the inverters. After the converter is switched off, resistors bring the voltage below 60 volts within 10 minutes. Sensors watch for current leaking to earth.
- Inverter units ×5: Each unit has four electronic switches, rated at 4,500 volts and 1,200 amperes, on a liquid-cooled plate. Together the five units supply three motors and operate the crowbar resistor. They switch 100 to 400 times a second and produce up to 2,180 volts at up to 175 Hz. When the train brakes, they turn the motors' output back into DC.
- Line converter units ×4: The hardware is the same as in the inverter units, but the four switches in each unit work together to carry more current. Two units make one converter, and the cabinet has two converters. They switch 250 times a second and are timed so that the current drawn from the wire stays close to a smooth wave.
- Heat exchangers + fans: The power compartment is sealed against dust and water. Two heat exchangers with fans cool the air inside it, along with the capacitors, connections and cables that have no liquid cooling of their own.
- Coolant pump & vessel: A pump sends a mixture of water and glycol through the cold plates under the switches and out to the locomotive's radiator. It can carry away about 49 kilowatts of heat. An expansion tank sits beside it.
- Control rack: The converter's own computer. It regulates the DC link, controls the motors and shuts the converter down when it finds a fault. Its commands reach the power switches through optical fibre, and a data link connects it to the locomotive's main computers.
- Contactors: A small contactor closes first and fills the capacitors gently through resistors. The main contactor then closes and the converter can run. Some voltage and current sensors share this compartment.
- Earthing switch: Connects the DC link to earth so that maintenance staff can work safely. The keys to the cabinet doors are released only when the earthing switches on both converters are closed. A light above the switch flashes while dangerous voltage remains.
- Resonant caps: Converting single-phase AC makes the DC link ripple 100 times a second, twice the frequency of the supply. These capacitors work with a coil in the transformer tank to absorb that ripple.
- Power terminals: The heavy cables connect here. They come from the two transformer windings and the filter coil, and go out to each of the three motors.

## About this guide

A guide to two Indian Railways electric locomotives, drawn from technical manuals and photographs.

This guide grew out of conversations with Claude about how a modern electric locomotive can send power back to the grid. It was built with Claude Code in October 2026 and redesigned that December.

Crafted by [Sriram Padmanabhan](https://www.sriramp.me/).

### Accuracy

The explanations are simplified, and the simulator gives only a rough picture of how the locomotives behave. If you find a mistake, please [report it on GitHub](https://github.com/tuxerman/electric-traction/issues).

### Sources and photographs

- [IRFCA: Inside WAP-4](https://irfca.org/members/sites/zubin/WAP4.html) by Zubin Dotivala. Captioned photographs of the machine room and the loco pilot's desk.
- [IRFCA: Electric Loco Tap Changer Operation](https://irfca.org/docs/tapchanger.html). The source for how the WAP-4 takes one notch at a time.
- [IRFCA: cab photos of electric locomotives](https://irfca.org/gallery/Locos/Electric/electric_cab_photos). Used as a reference for the simulator's instruments.
- [Advanced Rail Controls: driver display manual (PDF)](https://www.arc.net.in/PDF/ARC_DOS_DDU_User_Manual.pdf). The source for the WAP-7's display in the simulator.
- [IRFCA photo gallery: electric locomotives](https://irfca.org/gallery/Locos/Electric/). Includes albums on the WAP-7, WAG-9 and WAP-5.
- [CLW / Hind Rectifiers IGBT propulsion manual (PDF)](https://clw.indianrailways.gov.in/uploads/3phase/Operatinal%20%26%20maintance%20%26%20troubleshoting%20manual.pdf). The source for the converter ratings and cabinet layout. Pages 48 to 75 show the cabinet.
- [IRIMEE: Introduction to Electric Locomotive (PDF)](https://rskr.irimee.in/sites/default/files/Electric%20Locomotive.pdf). The source for the WAP-4's ratings and the figure for energy saved by braking.
- [CLW main transformer specification (PDF)](https://clw.indianrailways.gov.in/uploads/Specification%20Main%20Trasformer%206531%20KVA.pdf).
- [RDSO loco specification (PDF)](https://rdso.indianrailways.gov.in/uploads/files/Specification%20No%20RDSO_2008_EL_SPEC_0066_%20Rev_%200%20Low%20Speed%20FRIEGHT%20(1).pdf). The source for the operating voltage range.
- [Head on Generation paper (PDF)](https://rskr.irimee.in/sites/default/files/Paper%20on%20HOG.pdf) and [Medha hotel load converter presentation (PDF)](https://rskr.irimee.in/sites/default/files/MEDHA%20HOTEL%20LOAD%20.pdf). On supplying the coaches with power from the locomotive.
- For video, search YouTube for “WAP-7 machine room” or “WAG-9 engine room walkthrough.”
