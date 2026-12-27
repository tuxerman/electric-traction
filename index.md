# Two generations of mainstay electric traction: WAP4 vs WAP7

The WAP-4 and the WAP-7 are two electric locomotives that haul long-distance passenger trains across India. They do the same job under the same 25,000-volt wire but come from two different generations of engineering.

The older WAP-4 is in essence a transformer with an adjustable output while the WAP-7 is a waveform generator. The WAP-7 also carries far more electronics and asks its loco pilot to work in a fundamentally different way. This guide explains how each locomotive works and what changed between them.

## How the WAP-4 works

The WAP-4's motors can take only so much voltage and current. Keeping them within those limits while the train gathers speed is the loco pilot's job.

### The basic idea

The WAP-4 is essentially a transformer with a movable tap. Each notch sends a share of the transformer's output voltage to the motors. Notch 16 gives about half of it and notch 32 gives all of it.

The motors run on DC so the supply is rectified and smoothed on the way. Apart from that they get whatever voltage the loco pilot selects.

### From wire to wheels

1. The pantograph collects AC at 25,000 volts from the overhead wire.
2. A transformer inside the body steps the voltage down.
3. A tap changer sets how much of that voltage reaches the motors. It has 32 positions known as notches and each one adds about 32 volts.
4. Banks of diodes called rectifiers convert the supply to DC.
5. Smoothing reactors even out the ripples in that DC. These are heavy iron-cored coils under the floor.
6. Six DC motors turn the wheels.

### Staying within the limits

A loco pilot cannot run straight up through the 32 notches. Each one puts more voltage on the motors and the motors have limits.

| What to watch | The limit |
|---|---|
| Motor current | 900 amperes continuously, or 1,000 for up to 10 minutes |
| Motor voltage | 750 volts |
| Grip | The wheels slip if the tractive effort (the pull at the wheels) is more than the rails can hold |

At a standstill the problem is current. A spinning motor generates a back-EMF that opposes the supply but a motor that is barely turning generates very little. Even a few notches bring a rush of current. If you take the sixth notch in the [simulator](https://etraction.sriramp.me/drive) before the train has moved, the main breaker opens and cuts the power.

The loco pilot therefore takes a notch and watches the ammeter jump. The current falls back as the train gains speed and only then is there room for another notch. This is repeated all the way up with a constant eye on the ammeter, the voltmeters and any sign of wheel slip.

At higher speeds the limit is voltage. From notch 20 the loco pilot can use a second lever marked MPS to weaken the motors' magnetic field. This reduces the back-EMF and lets more current through without raising the voltage.

### A wheel that springs back

The handwheel has no notch numbers around it. It rests at a position marked N with a plus on one side and a minus on the other. Turning it to plus adds one notch and turning it to minus takes one away. Either way it springs back to N.

Holding the wheel over has no further effect. A relay allows only one notch per turn and the wheel must return to N before the next. A separate indicator on the desk shows which notch the locomotive has reached.

This account is simplified. Loco pilots do all this while responding to signals and gradients as well.

This plan is a schematic. The larger equipment is placed according to railway and manufacturer documents but the order of the smaller cabinets is approximate.

## How the WAP-7 works

The WAP-7 starts with the same 25,000 volts but replaces the tap changer with fast electronic switches. Computers now keep the motors within their limits.

### The basic idea

The WAP-7 puts a reservoir between the wire and the motors. It keeps a bank of capacitors charged from the overhead supply and draws on that charge to build a new supply of its own.

This makes it a waveform generator. The loco pilot asks for a certain tractive effort and the locomotive generates waves at the voltage and frequency needed to produce it.

### From wire to wheels

1. The pantograph collects AC from the overhead wire as it does on the WAP-4.
2. A transformer under the floor steps the voltage down. It has no tap changer.
3. Line converters turn the AC into DC using electronic switches called IGBTs. Unlike the WAP-4's diodes, these converters can pass power in both directions.
4. A bank of capacitors known as the DC link holds that supply steady at about 2,800 volts.
5. Inverters turn the DC back into AC in the form of three overlapping waves. These are the three phases that give this type of locomotive its name.
6. Six induction motors turn the wheels at a speed that follows the frequency of the waves.

### The loco pilot's job

One lever controls both pulling and electric braking. The loco pilot pushes it forward for tractive effort and draws it back for braking effort. It stays where it is put, unlike the WAP-4's handwheel.

The motors still have limits but the loco pilot no longer has to guard them. It is fine to ask for full tractive effort from a standstill because the computers bring the current up at a safe rate. They also hold the voltage in range and ease off if the wheels begin to slip.

There are still meters on the desk but the loco pilot does not have to check them before every change. That leaves more attention for the line ahead.

Two traction converters labelled SR1 and SR2 feed three motors each. The locomotive can continue on one if the other fails. Select either one on the plan to look inside its cabinet.

This account is simplified. The locomotive also has auxiliary converters, cooling circuits and protection systems. The plan shows where the main ones are.

This plan is a schematic. The larger equipment is placed according to railway and manufacturer documents but the order of the smaller cabinets is approximate. The WAP-7 is shown with the newer IGBT type of converter.

## The DC link: one steady voltage

A bank of capacitors held at about 2,800 volts sits between the overhead wire and the WAP-7's motors. It allows the two sides to work independently.

- Supply side: The overhead wire, transformer and line converters. The voltage in the wire rises and falls.
- DC link: Held at about 2,800 volts
- Motor side: The inverters and motors. They draw only on the DC link.

The link works like a reservoir. The line converters keep filling it while the inverters draw from it to generate the waves that drive the motors. It holds only a moment's worth of energy and has to be refilled continuously.

The line converters hold the link at its set voltage so the inverters never deal with the overhead wire directly. As far as the motors are concerned the supply hardly changes.

Software engineers will recognise the DC link as a decoupling layer. It works much like a service with a service-level objective, which is a stated standard that other systems can plan around. The output holds steady as long as the input stays within range.

There are limits. When the wire drops below about 22.5 kilovolts, the link holds its voltage but the locomotive has less power to offer. Below about 16.5 kilovolts the converters can no longer regulate the link and power to the motors is cut.

The WAP-4 has no such buffer. Its motors feel any drop in the wire's voltage at once.

## Where the energy goes when a train brakes

A motor turned by the wheels becomes a generator and the work of generating electricity slows the train. The two locomotives do very different things with that power.

The WAP-7 sends it back up the wire. Its inverters turn the motors' output into DC and feed the DC link. The line converters then run in reverse to shape that DC into AC that matches the overhead supply. This is regenerative braking. One Indian Railways training document puts the energy saving at 16 to 18 per cent.

The WAP-4 cannot do this because its diodes pass current in only one direction. Its braking energy goes to resistors on the roof and is lost as heat. This is known as rheostatic braking.

On a phone you can scroll the drawings sideways to see the whole locomotive. Both locomotives also have air brakes that are not shown here.

## What keeps each locomotive steady

A feedback loop measures something, compares it with a target and makes a correction. Both locomotives depend on one but on the WAP-4 it runs through the loco pilot.

### On the WAP-4

Each notch sets a fixed voltage. The back-EMF of the motors opposes it and rises with speed. Less current flows as a result and the tractive effort drops away. It falls faster than the current does because that same current also creates the motors' magnetic field.

The next notch restores the current and the cycle repeats. Plotted against speed, the tractive effort looks like the teeth of a saw. The pattern is easy to see in the second chart of the [simulator](https://etraction.sriramp.me/drive).

The loco pilot is part of the loop. Take a notch too soon and the current goes past its limit. Wait too long and the train loses tractive effort. All of this happens at human speed. Even the simulator's automatic loco pilot acts no more than once a second.

### On the WAP-7

| Measured | Adjusted | Switching rate |
|---|---|---|
| DC link voltage | Line converters | 250 times a second |
| Motor speed and current | Inverter voltage and frequency | 100 to 400 times a second |
| Voltage spikes on the DC link | A resistor that burns off the excess | Only when needed |

The loco pilot is now outside the loop and only sets the target for tractive effort. These loops hold it and keep the motors within their limits.

The rates shown are how often the power switches operate. The control computers run their own calculations at speeds the manual does not give.

## Drive them yourself

Both locomotives pull the same 1,050-tonne train from a standstill to 110 kilometres an hour. Let the computer drive or take over one of them yourself. The computer gives the WAP-7 full tractive effort from the start but keeps the WAP-4 within the 900 amperes its motors can carry continuously.

- To watch, leave both loco pilots on Auto and press Start.
- To race, switch one locomotive to Me. The computer drives the other.
- To test them, lower the voltage at the pantograph during a run and see how each one copes.

### What passengers feel

Passengers do not notice the WAP-4's uneven tractive effort. Each notch adds only about 10 to 60 kilonewtons to a train that weighs about 1,160 tonnes with its locomotive. The extra effort then fades over several seconds.

The WAP-4's motors also soften jolts because their tractive effort drops as soon as the locomotive runs ahead of the train. The WAP-7 holds its tractive effort steady. This is partly why a hard start can feel jerkier.

### Why more voltage is not always quicker

In this simulator the WAP-4 is slower at 27.5 kV than at 22.5. A higher voltage in the wire makes each notch a bigger step and the loco pilot may have to settle for one that is further below the 750-volt limit.

### How the computer drives

On the WAP-7 the computer asks for full tractive effort all the way to 110 km/h. Real loco pilots would usually build up more gently.

On the WAP-4 it drives more cautiously. It keeps the motors below 900 amperes, which they can carry all day, and takes notches until they reach 750 volts. Only then does it use the weak-field lever. The motors can take more current for a few minutes and a loco pilot in a hurry could use that to close some of the gap.

### What the simulator leaves out

The train is made up of about 22 modern LHB coaches weighing 1,050 tonnes and runs on level track.

The model covers acceleration only and treats all six motors as identical. The motor constants and train resistance are estimates. Real cabs also have brake gauges, a battery meter and many more switches.

### What the loco pilot no longer does

On the WAP-4 the loco pilot has to judge every notch by first checking the motor current, the voltage and the grip of the wheels. On the WAP-7 the loco pilot asks for tractive or braking effort and the locomotive watches those limits itself.

Good engineering often has this effect. A task that once needed constant attention becomes something people can rely on without thinking about it.

The interactive version with the simulator is at https://etraction.sriramp.me/.


## Appendix: what is where

### WAP-4 floor plan

- Rheostatic brake resistors: Banks of resistors that turn braking energy into heat and a blower to cool them. They work less well at low speed when the current through them limits the braking effort.
- Compressors: Motor-driven compressors supply air for the brakes. They run on three-phase power from the Arno converter.
- Traction motor blower 1: Forces air down to cool the DC motors on the first bogie.
- Silicon rectifier 1: A bridge of 64 diodes that turns the transformer's AC into DC for the motors. Each block is rated at about 2,700 amperes and 1,050 volts. It has no controls of its own and is cooled by a dedicated blower.
- Transformer + tap changer: An oil-cooled transformer that weighs 12.2 tonnes and is rated at about 5,400 kVA. The tap changer sits on top. Its 32 positions raise the motor voltage in steps of about 32 volts. Heavy switches and resistors handle the move from one position to the next.
- Silicon rectifier 2: A second diode bridge connected in parallel with the first on the AC side.
- Smoothing reactors: Iron-cored coils that smooth the uneven DC from the rectifiers before it reaches the motors. Each is rated at 1,250 volts and 1,050 amperes and has its own blower.
- Contactor & relay panels: Electrically operated switches and relays. They connect the motors, reverse their direction, change over to braking and weaken the motor fields when the loco pilot moves the MPS lever.
- Blower 2 + oil cooling: A second blower for the traction motors. The pump and radiator that cool the transformer oil are here too.
- Arno converter: A rotating machine that turns a single-phase 415-volt supply into the three-phase power needed by the blowers and compressors. Many locomotives were later fitted with electronic converters instead.

### WAP-7 floor plan

- Control cubicle SB1: A low-voltage cabinet that holds the first of two vehicle control computers in a sealed case with a heat exchanger. It also holds the link used when two locomotives work together.
- Aux converter box 1: A 130 kVA electronic converter that supplies three-phase power at 415 volts to the locomotive's own equipment. It can vary the frequency and is cooled by the machine-room blowers.
- Compressors & brake panel: The air supply and the panel that controls the air brakes.
- Main transformer: An oil-cooled transformer that hangs under the middle of the locomotive. It has four 1,269-volt traction windings and each converter uses two of them. There is also a 1,000-volt auxiliary winding and a filter winding. The tank also holds coils that help smooth the DC link. Locomotives built to power the coaches have extra windings for that purpose. The 7,775 kVA version has two of these rated at 622.5 kVA and 960 volts each. The first such locomotives had a single 945 kVA winding at 750 volts.
- Traction converter SR1: A stainless-steel cabinet that weighs 2.7 tonnes and stands about 2.1 metres tall. It holds the line converters, the DC link and the inverters for the three motors of the first bogie. The drawing below shows what is inside.
- Traction converter SR2: This cabinet is identical to SR1 and feeds the three motors on the second bogie. The locomotive can continue on one converter if the other fails.
- Cooling units & blowers: Radiators and blowers for the transformer oil and the converter coolant. The traction motor blowers are here too. Conversions to IGBT equipment reused the radiator section that had cooled the older oil-filled converters.
- Hotel load converters: Two 500 kVA converters that supply the coaches with three-phase power at 750 volts. This arrangement is known as head-on generation. Each coach steps the supply down to 415 volts. The loco pilot turns it on with a switch marked BLHO and must do so again after each neutral section. Only some WAP-7s have this equipment and its position on this plan is approximate.
- Aux converter box 2: Two more 130 kVA auxiliary converters and the battery charger. The others share the load if one of the three converters is taken out of use.
- Control cubicle SB2: The second vehicle control computer. It acts as a backup and can take over from the first.

### WAP-7 traction converter cabinet

- Crowbar resistor: A 2.5-ohm resistor on the roof of the cabinet that is cooled by the surrounding air. It switches on when the DC link voltage spikes. This can happen when the wheels slip or the pantograph bounces. It can absorb about one megajoule each time but needs at least 10 minutes to cool after two or three uses in a row. It also drains the DC link at shutdown. It is not used for braking.
- DC-link capacitors: This is the DC link itself. It is a bank of large capacitors held at about 2,800 volts that acts as the buffer between the line converters and the inverters. Resistors bring the voltage below 60 volts within 10 minutes of the converter being switched off. Sensors watch for current leaking to earth.
- Inverter units ×5: Each unit has four IGBTs rated at 4,500 volts and 1,200 amperes on a liquid-cooled plate. Together the five units supply three motors and operate the crowbar resistor. They switch 100 to 400 times a second and produce up to 2,180 volts at up to 175 Hz. When the train brakes they turn the motors' output back into DC.
- Line converter units ×4: The hardware is the same as in the inverter units but the four switches in each unit work together to carry more current. Two units make one converter and the cabinet has two converters. They switch 250 times a second and are timed so that the current drawn from the wire stays close to a smooth wave.
- Heat exchangers + fans: The power compartment is sealed against dust and water. Two heat exchangers with fans cool the air inside it. This also cools the capacitors, connections and cables that have no liquid cooling of their own.
- Coolant pump & vessel: A pump sends a mixture of water and glycol through the cold plates under the switches and out to the locomotive's radiator. It can carry away about 49 kilowatts of heat. An expansion tank sits beside it.
- Control rack: This is the converter's own computer. It regulates the DC link, controls the motors and shuts the converter down when it finds a fault. Its commands reach the power switches through optical fibre. A data link connects it to the locomotive's main computers.
- Contactors: A small contactor closes first and fills the capacitors gently through resistors. The main contactor then closes and the converter can run. Some voltage and current sensors share this compartment.
- Earthing switch: Connects the DC link to earth so that maintenance staff can work safely. The keys to the cabinet doors are released only when the earthing switches on both converters are closed. A light above the switch flashes while dangerous voltage remains.
- Resonant caps: Converting single-phase AC makes the DC link ripple 100 times a second. That is twice the frequency of the supply. These capacitors work with a coil in the transformer tank to absorb the ripple.
- Power terminals: The heavy cables connect here. They come in from the two transformer windings and the filter coil and go out to each of the three motors.

## About this guide

A guide to two Indian Railways electric locomotives based on technical manuals and photographs.

Crafted by [Sriram Padmanabhan](https://www.sriramp.me/).

This guide grew out of conversations with Claude about how a modern electric locomotive can send power back to the grid. It was built with Claude Code in October 2026 and redesigned that December.

### Accuracy

The explanations are simplified and the simulator gives only a rough picture of how the locomotives behave. If you find a mistake, please [report it on GitHub](https://github.com/tuxerman/electric-traction/issues).

### Sources

#### Photographs

- [Inside WAP-4](https://irfca.org/members/sites/zubin/WAP4.html): Machine room and loco pilot's desk with captions, by Zubin Dotivala (IRFCA)
- [Cab photos of electric locomotives](https://irfca.org/gallery/Locos/Electric/electric_cab_photos): Reference for the simulator's instruments (IRFCA)
- [Electric locomotive gallery](https://irfca.org/gallery/Locos/Electric/): Albums on the WAP-7, WAG-9 and WAP-5 (IRFCA)

#### How the WAP-4 works

- [Introduction to Electric Locomotive (PDF)](https://rskr.irimee.in/sites/default/files/Electric%20Locomotive.pdf): WAP-4 ratings and the energy saved by braking (IRIMEE)
- [Electric Loco Tap Changer Operation](https://irfca.org/docs/tapchanger.html): How the WAP-4 takes one notch at a time (IRFCA)
- [Optimized Algorithms for Effective Driving of Tap Changer Controlled Electric Locomotives](https://globalrailelectrica.com/experts-column/optimized-algorithms-for-effective-driving-of-tap-changer-controlled-electric-locomotives-in-indian-railways-a-case-study/): When to take each notch and weaken the field on a WAP-4 (Shayak Bhattacharjee, IIT Kanpur)
- [Electric locomotive classes](https://irfca.org/faq/faq-loco2e.html): The WAP-4 motor's rated speed (IRFCA)

#### How the WAP-7 works

- [IGBT propulsion manual (PDF)](https://clw.indianrailways.gov.in/uploads/3phase/Operatinal%20%26%20maintance%20%26%20troubleshoting%20manual.pdf): Converter ratings and cabinet layout, shown on pages 48 to 75 (CLW and Hind Rectifiers)
- [Main transformer specification (PDF)](https://clw.indianrailways.gov.in/uploads/Specification%20Main%20Trasformer%206531%20KVA.pdf): Transformer windings and ratings (CLW)
- [Locomotive specification (PDF)](https://rdso.indianrailways.gov.in/uploads/files/Specification%20No%20RDSO_2008_EL_SPEC_0066_%20Rev_%200%20Low%20Speed%20FRIEGHT%20(1).pdf): Operating voltage range (RDSO)
- [Driver display manual (PDF)](https://www.arc.net.in/PDF/ARC_DOS_DDU_User_Manual.pdf): The WAP-7's display in the simulator (Advanced Rail Controls)

#### Power for the coaches

- [Head on Generation paper (PDF)](https://rskr.irimee.in/sites/default/files/Paper%20on%20HOG.pdf): Supplying the coaches from the locomotive (RDSO and IRIMEE)
- [Hotel load converter presentation (PDF)](https://rskr.irimee.in/sites/default/files/MEDHA%20HOTEL%20LOAD%20.pdf): The converters that do it (Medha)

For video, search YouTube for “WAP-7 machine room” or “WAG-9 engine room walkthrough”.
