# UNI Scripting Documentation

> Unofficial, community-driven documentation for UNI: Craft Your World.
> Converted from the supplied `IndexNew_v3.html`. This is a content conversion; review formatting and links before publishing.

## Table of Contents

- [WELCOME](#welcome)
- [What is script?](#what-is-script)
- [What is Text?](#what-is-text)
- [What is number?](#what-is-number)
- [Color](#color)
- [Material](#material)
- [Image](#image)
- [Audio](#audio)
- [Clothing](#clothing)
- [Prop](#prop)
- [Array](#array)
- [Vector](#vector)
- [Debug.print](#debugprint)
- [if](#if)
- [Current Player](#current-player)
- [Variables](#variables)
- [Group Object](#group-object)
- [Trigger](#trigger)
- [Detectable Component](#detectable-component)
- [World Camera](#world-camera)
- [UI System](#ui-system)
- [Learning Roadmap](#learning-roadmap)
- [Rich Text Formatting](#rich-text-formatting)
- [UI Base](#ui-base)
- [UI Layer](#ui-layer)
- [Player](#player)
- [Inventory](#inventory)
- [UI](#ui)
- [UI Button](#ui-button)
- [UI Score Rank](#ui-score-rank)
- [Page not found](#page-not-found)

---

## WELCOME

# WELCOME

Welcome to Uni:Craft your world Unofficial Scripting Documentation.

Uni Scripting Documentation is an unofficial, community-driven documentation project focused on
scripting features in UNI: Craft Your World.
While its primary focus is scripting APIs, this documentation also covers related systems,
components, UI features, text formatting, and other technical behaviors that may help creators
understand and develop their projects.
The documentation combines official references, direct testing, and community observations to
provide practical information about UNI's scripting environment

This website was created by **ShinSekai** to help creators learn **Uni**(Uni:Craft Your
World) scripting more easily.

### What is this website?

This documentation contains community-made explanations, examples, and references for **Uni**
scripting features.

### Report an Issue

Found incorrect information or missing documentation? Please submit a report.

### How to read the labels

Official from Uni's own documentation. Tested checked by a named contributor on a device and version.
Reported from the community or another guide, not tested
here. Unverified a guess or a work in progress.

### Disclaimer

This documentation is based on personal experience ,testing,other community Resource and official
documentation By **Uni** itself. Some information may be incomplete, incorrect, outdated, or
differ after platform updates,
also we only include a scriptable properties except the properties is related to script
execution

### Notes:

**Written script code** in this documentation is not a valid UNI Syntax,is just a reference
from Uni Script Block,Script in **UNI** is a block based script like scratch and other...

## Terms used in this documentation

### Frame tick (tick)

:   One increase of the frame tick counter. It is meant to match one frame update of the game.
    Two events
    on the same tick saw the same counter value. Timing in this documentation is measured in
    ticks, not in
    seconds. This is a unit used by this documentation, not an official UNI term.

### Tick difference

:   The distance between two events counted in ticks. "0 ticks" means the same tick. "1 tick"
    means the
    next counter value.

### How long is one tick?

:   If the counter loop runs once per frame, one tick lasts about 1000 ÷ FPS milliseconds:
    roughly 16.7 ms at
    60 FPS and 33.3 ms at 30 FPS. This is why the same script can show different timing on
    different
    devices.
:   A Frame by frame loop increases a counter variable (a Global Variable or Player Variable) by
    1 each time
    it finishes. When an event runs, the counter value is read. The difference between two
    readings is the tick
    difference. "Same tick" means the same counter value.

### Limitation

:   A tick measured this way counts loop iterations. It matches real frames only if the loop
    runs exactly once
    per frame. The order of events inside one frame cannot be told apart with this method.

# License

Unless noted otherwise, the original content of this documentation is licensed under
[CC BY-SA 4.0](https://creativecommons.org/licenses/by-sa/4.0/). You may copy, modify, translate and share it, even
commercially, if
you credit "UNI Scripting Documentation (ShinSekai & Community)", link to the license,
indicate if you
made changes, and share your changes under the same license.

Third-party material, such as the official UNI documentation, UniGuideHub, and UNI game assets
and
screenshots, belongs to its respective owners and is not covered by this license.

# Resource

[Official Documentation - Uni craft your world -
notion](https://uniguidebook.notion.site/?v=63db51a65c11442e9679f579b429f23c)

an official documentation by uni itself

[Unofficial Documentation - Community - Uni Guide Hub](https://uniguidehub.com/docs)

an unofficial documentation like This web by Uni Community-RhmanSptra

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   Not recorded

Contributors
:   ShinSekai & Community

Tested on

Environment
:   Android emulator

**See also**

Related
:   [Learning Roadmap](#/guide/learning-roadmap)

Other guides
:   Not specified

---

## What is script?

# What is script?

Page:
partly tested

In Uni and other platform ,script is a buch of code use for execute instruction

# Script Type

Uni has 2 different script type Client and Cloud

**Note:**only some user can access client type script regulations are not found

# What is event?

Events are triggers that run a script when a specific action or condition occurs.

Execution flow:Event→Script→Commands

**Note:**A script cannot run by itself and must be triggered by an Event

**Note:**only Some Events can also provide or return a value to the script

# Thread-like behavior

**Observed behavior**: Triggering an event again may start another execution while the
previous execution is still running. This means multiple executions of the same event can run
concurrently.
The exact mechanism behind this behavior is currently undocumented. This is described as
thread-like behavior based on its observed behavior, not as confirmation that UNI uses actual
threads

**FunFact:**This behavior was originally observed/reported by a community member

# Execution Mode: Server vs Local

Official Execution mode is a separate setting from the event
type. It decides
*where* a script runs. You can switch it with the button above the Event Name.

Before this change, every script ran on the client side. The **Server Execution** option was
added so you can
control whether a script's effects are synchronized to all players or only affect specific
clients.
The old **Network Setting** option was removed because this setting covers its logic.

## Server Execution

Recommended default. The server runs the script and forces the result to be synchronized to every
player, so
all clients see the same effect.

**Use cases:**

- Changing player attributes, for example increasing movement speed.
- Environment interactions, for example moving an object or changing its color.
- A shared gate that opens for everyone.

## Local Execution

The script runs only on the client of the player who triggered the event.

- **`Set to` statements:** you can choose whether the statement synchronizes or
  not. With
  synchronization off, the change is visible only on that client. Example: Player A sees a red
  block while
  Player B sees the same block as green. This is useful for faction-based PvP games.
- **`Execute Command` statements:** always synchronized. Even inside a local
  event, the command
  still broadcasts to all clients.

**Use cases:**

- Private interactions, for example a door that opens only for the player who pressed the
  button.
- Faction or character-specific visual effects.

## Restrictions

- **UI events** support Local Execution only. This setting cannot be changed.
- The old **Network Setting** option no longer exists.

**Known Issue:** The Debug function runs locally only and cannot simulate the server
environment, so what
you see while debugging can differ from the synchronized behavior in a real multiplayer session.
A
"Multiplayer Debug" feature is planned for a future version.

Status
:   Official

Uni version
:   Not recorded

Source
:   Uni official announcement and UniGuideHub (Execution Mode)

# Broadcast

Broadcast is used to send signals that can be received by objects with the **When Broadcast
Recieve** event enabled.

A broadcast can provide two values to the receiving event: **Sender** and **Parameters**.

## How to use broadcast

To send a broadcast, use the **Execute** block to run the **Send Broadcast** command.

Written representation:

`Execute(self.Send Broadcast)`
`Execute(Self.Send Broadcast(Parameters,Parameters-N))`

This sends a broadcast signal from the object executing the command.

## Parameters

Parameters are optional values sent along with a broadcast signal and received through the
**When Broadcast Recieve** event.

- **Optional:** Parameters do not need to be configured when creating a broadcast.
- **Multiple value types:** Parameters can use different value types supported by UNI, such
  as Text, Number, Boolean, Group, and Tool.
- **No initial value:** Parameters cannot be assigned an initial value when creating the
  broadcast.
- **Cannot be changed through scripts:** Parameters Type cannot be modified through
  scripts.

Parameters can only be accessed by the receiving event if they were configured when the broadcast
was created.

## Sender

Sender refers to the object that sent the broadcast signal through the **Execute** block.

The receiving event can use Sender to identify the object that sent the broadcast.

## How to receive broadcast

To receive a broadcast, open the object's **Properties** tab and scroll down until you find
the **When Broadcast Recieve** event.

If the event is not visible, click the three-dot menu at the top of the Properties tab and enable
the event.

Objects with this event enabled can receive broadcast signals.

## Event-like behavior

Keep Loop Until combined with Wait Until Receive Broadcast can produce behavior similar to an
Event waiting for a Broadcast.
However, the script itself must already be running, while
an Event is used to trigger the script

Written representation:

```` ```
keep loop until(false):Frame by Frame Execution
     Wait Until Recieve broadcast(select broadcast)
``` ````

## Notes

- The **When Broadcast Recieve** event is available across various UNI components, systems,
  object,and other...
- A broadcast can be received by multiple objects with this event enabled.
- The available values depend on the broadcast configuration.

Known Issues:When you created broadcast in Model editor mode,the
broadcast may cant be saved even you Update/Saved your model

# Availability

Broadcast,Broadacast Parameters,script and event in Context

| Resource | Model Editor - World Editor | Model Editor - World Runtime(Create Model) | Status |
| --- | --- | --- | --- |
| event and script | Un available | Available Can be executed | Partially Tested |
| Broadcast | Available | Available | Tested |
| Broadcast Parameters | Available | Available | Tested |

## Notes:

- Broadcast and Broadcast Parameters must be in the same name to being available in Model
  editor-World Runtime
- Disclaimer:Event and script Availability is Partially tested maybe
  wrong

# Security Considerations

Some variable behaviors documented on this page may have security implications when used in
multiplayer projects.

Global Variables, particularly those with synchronization enabled, should be handled carefully
when storing important game-related data.

The exact security boundaries and access permissions of UNI's variable system have not been fully
established. Therefore, creators should avoid assuming that a variable is protected simply
because it is not directly exposed through the game's interface.

### Recommendations

- Avoid storing sensitive information: Do not use Global Variables to store passwords, private
  credentials, or other confidential information.
- Avoid exposing variable information: Be careful when sharing screenshots, videos, or project
  demonstrations that reveal important Global Variable names or configurations.
- Use appropriate variable scopes: Choose Global, Player, Object, or Local Variables according
  to their intended purpose. Do not assume that variable scope alone provides security.
- Verify important game data: Regularly review important variable configurations and their
  behavior.
- Maintain backups: Keep at least one backup of important project versions so that you can
  recover from unexpected changes.
- Review project behavior: Test multiplayer functionality and verify that important game
  states behave as expected.
- If your world does not need it, keep the option to bring in external tools, vehicles and
  characters
  disabled. Unverified It is believed to be disabled by
  default.
- Avoid generic variable names such as `Score` or `Coins` for important
  data such as
  progress or economy values.
- Do not rely on a variable name alone to protect important data.
- Always provide a non-UI way to switch a player's UI back before using Default UI or None UI.

### Security Disclaimer

The behaviors described in this section are based on observations and testing. They do not
confirm that every Global Variable is externally accessible or that every project is vulnerable.

Some findings in this documentation, such as variable access through different paths, are
documented so
that world creators can protect their worlds. Reproduction steps are intentionally not included.
Only test
in worlds and accounts you own. Do not use this on other people's worlds.

Creators should treat undocumented access behavior and unexpected variable modifications as
potential security concerns until their exact cause is established.

This documentation is intended for educational and defensive purposes. It does not encourage
unauthorized access, modification, or exploitation of other creators' projects.

## Further Reading

[UniGuideHub · World Events](https://uniguidehub.com/docs/events)

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   Not recorded

Contributors
:   ShinSekai & Community

Tested on

Environment
:   Android emulator

**See also**

Related
:   [Commands](#/api/commands), [Expression](#/api/expression), [Logic](#/api/logic)

Other guides
:   [UniGuideHub](https://uniguidehub.com/docs) Reported

---

## What is Text?

# What is Text?

Page:
tested

## Introduction

Text is a sequence of characters used to store words, symbols, or sentences.

### Example:"hello world"

## How to Access

### •Index•

UNI uses a character indexing system to locate text positions

Every character inside a text has its own position number.

### Example:Hello World

Result:1 = H,2 = e,3 = l,4 = l,5 = o,6 = [space],7 = W,8 = o,9 = r,10 = l,11 = d]

start's with 1 and required a space

### Expression → Text → Join

---

## What is number?

# What is number?

Page:
tested

## Introduction

UNI uses number for mathematical concept and value used to count, measure, and label quantities

### Example:10

### Disclaimer: Decimal separator may depend on your device language or region settings

### Some devices use "." while others use "," for decimal numbers

## How to Access

### Expression → Number → mathematical operations

mathematical operation use for modify the value.mathematical operation like summation/subtraction/multiplication/divide

### Example:10+10

result=20

Note:Mathematical Operation also can be used for modify Vector value

### Expression → Number → pick random

using for pick random number between selected number

### Example:1 to 100 pick random integer

result=88

### Expression → Number → remainder

Returns the remainder after dividing one number by another.

### Example1:10/4

result=2 .because 10/4=2 remainder 2

### Example2: 10/2

result=0 .because 10/2 = 5 remainder 0

Note:Similar to % (modulo) in many programming languages such as Lua, Luau, JavaScript, and
Python.

### Expression → Number → Sin/Cos

### Sin

The Sin block returns a value between -1 and 1 based on an angle.
Because the value changes smoothly over time.

### Examples&Result:Sin(0) = 0 ,Sin(90) = 1 ,sin(180) = 0 ,Sin(270) = -1

### Cos

The Cos block returns a value between -1 and 1 based on an angle.
It works similarly to Sin,
but starts at a different position in the wave cycle.

### Examples&Result:cos(0) = 1 , cos(90) = 0 , cos(180) = -1 , cos(270) = 0

### Sin Cos Graph

[

](Video/SinCosGraphDocs.mp4)

Note:Sin(blue),Cos(Red)

### tan(Custom)

Tan is not directly available in UNI, but it can be calculated using Sin and Cos

`Create new([tan]) = sin(angle) / cos(angle)`

### Expression → Number → PI

Returns the mathematical constant Pi (π)

### Example:PI = 3.14159265...

### Expression → Number → touch (X/Y) Position

### Touch X Position

Returns the current horizontal touch position on the player's screen.

### Touch Y Position

Returns the current vertical touch position on the player's screen.

### Usage

Touch X Position and Touch Y Position can be used as an alternative way to get the player's touch
position without using a Touch Event.
this is useful when Touch Events are unavailable or when the player is interacting with UI
elements that prevent Touch Events from firing.

Notes:Requires continuous updates (looping) to track movement.
Can be accessed from different scripts.
Works while interacting with UI elements.
Can be used without Touch Events.

### Expression → Number → Between Distance

Use for Calculate distance Between 2 different Object

Note:Only 3D to 3D object or Only 2D to 2D Object

Properties

### Rounding

use for rounding decimal number to integer

### Example:10.55 Rounding

result=11

### Example = 10.4 Rounding

result=10

note:if decimal number >5 = rounding up

if decimal <= 5 = rounding down

### Rounding Down

always rounding down decimal number to integer

### Example:10.55 Rounding down

result:10

### Rounding up

always rounding up decimal number to integer

### Example:10.55 Rounding Up

result:11

### Absolute value

change negative number to positive

### Example:-20 Abs Value

result:20

### opposite value

change number to opposite number

### Example1:12 opposite value

result:-12

### Example2:-40 opposite value

result: 40

### exponent

Exponent is used to raise a number to a selected power

### Example: 2.Exponent to the (2) power

result:4

Note: 2² = 2 × 2 = 4

### Nth Root

Returns the N-th root of a number.

### Example: 16 Nth Root to the (2) root

result:4

Note: 2nd root = square root (√), 3rd root = cube root (∛).

### Keep N Decimal

Rounds a number and keeps the selected amount of decimal places.

### Example: 12.23 Keep (1) Decimal

result:12.2

## To String

Converts a number into a string.

## Custom Math Noises

Contributor: ShinSekai · Environment: Emulator-Android (Android) · UNI 2.54.2
· 08/12/2026

Noises usualy to make a terrain generator also this is to make terrain generator

### HOW TO USE(IMPORTANT)

### #1 local variable

Size:Size of the map

X:X start position

Z:Z start position

### config

formula:

SinX1=Sin(X\*0.1)

SinZ1=Sin(Z\*0.1)

SinX2=Sin(X\*0.07+10)\*0.5

SinZ2=Sin(Z\*0.07+10)\*0.5

SinX3=Sin(X\*0.13+25)\*0.3

SinZ3=Sin(Z\*0.13+25)\*0.3

### SinX=SinX1+SinX2+SinX3

### SinZ=SinZ1+SinZ2+SinZ3

### Height=SinX+SinZ

Using multiple Sin waves with different frequencies and amplitudes creates more natural terrain
shapes.

(ShinSekai:Sorry if the formula is too long i do my best😭)

### Polishing

## Further Reading

[UniGuideHub · Number variable type](https://uniguidehub.com/docs/variables/number-type)[UniGuideHub · Number expressions](https://uniguidehub.com/docs/expression/number)[UniGuideHub · Value Number](https://uniguidehub.com/docs/expression/number/value-number)

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   Not recorded

Contributors
:   ShinSekai & Community

Tested on

Environment
:   Android emulator

**See also**

Related
:   [Text / String](#/api/string), [Vector](#/api/vector), [Array](#/api/array)

Other guides
:   [UniGuideHub](https://uniguidehub.com/docs) Reported

---

## Color

# Color

Page: partly tested

Color is a variable type that holds a color. When a Color is shown in a text, it is displayed as
RGB.

## Properties

Color properties can be read but not changed by scripts.

| Property | Type | Description |
| --- | --- | --- |
| Red | Number | Red channel. Range 0 to 255. |
| Green | Number | Green channel. Range 0 to 255. |
| Blue | Number | Blue channel. Range 0 to 255. |
| Opacity | Number | Opacity of the color. Range not tested. Unverified |
| Hue | Number | Hue of the color. Range not tested. Unverified |
| Saturation | Number | Saturation of the color. Range not tested. Unverified |
| Brightness | Number | Brightness of the color. Range not tested. Unverified |

## Commands

None.

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   December 25,2026

Contributors
:   ShinSekai & Community

Tested on

Environment
:   Android emulator

---

## Material

# Material

Material is a variable type used to change the material of an object, such as a Group Object.

## Properties

None.

## Commands

None.

See also: [Image](#/api/image) (the To Material property creates a Material from an
Image).

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   December 25,2026

Contributors
:   ShinSekai & Community

Tested on

Environment
:   Android emulator

---

## Image

# Image

Image is a variable type that is usually used to change the image property of a UI Object (2D
object).

## Properties

### To Material

Converts the Image into a [Material](#/api/material) that can be applied to a World
Object.

## Commands

None.

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   December 25,2026

Contributors
:   ShinSekai & Community

Tested on

Environment
:   Android emulator

---

## Audio

# Audio

Audio is a variable type used by properties and commands that need an audio parameter, for
example
[Play Audio](#/api/player/play-audio).

## Properties

None.

## Commands

None.

<

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   December 25,2026

Contributors
:   ShinSekai & Community

Tested on

Environment
:   Android emulator

---

## Clothing

# Clothing

Page: partly tested

Clothing is a variable type that can hold clothing items such as pants, shirts, hats, faces and
backpacks, and others.

## Properties

None.

## Commands

None.

**Note:** The different clothing categories are not researched one by one yet.
Unverified

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   December 25,2026

Contributors
:   ShinSekai & Community

Tested on

Environment
:   Android emulator

---

## Prop

# Prop

Page: partly tested

Prop is a variable type that can hold a melee weapon, gun, hand prop, key or buildable.

## Properties

None were found through variables.

## Commands

None were found through variables.

**Note:** The properties and commands of each prop type need more research.
Unverified

See also: [Inventory](#/api/player/inventory).

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   December 25,2026

Contributors
:   ShinSekai & Community

Tested on

Environment
:   Android emulator

---

## Array

# Array

Page:
tested

## Introduction

Arrays store multiple values of the same data type in a single variable.

**Note:** Arrays can only store one data type. Nested arrays are not supported.

**Note:** Note: Local Variables currently support only Text Array (using String.Cut()) and
Player Array (using the All Player expression)

**Note:** Most array types are only available through Global, Player, or Object Variables.

Array types are accessed through variable types that support them:

## How to Access

Properties

### N-th Item

Returns the item at the specified index.

Can also be used to replace the value at the selected index.

**Note:** The new value must match the array's data type.

### Length

Returns the total number of items stored in the array.

Result:Number

### Random Item

Returns a random item from the array.

### Exist in the N-th Item

Checks whether the specified index contains a valid value.

**Example:**

{26}

Exist in the N-th Item (1)

Result: True

Exist in the N-th Item (5)

Result: False

### Find Index

Returns the index of the specified item.

If multiple items have the same value, only the first matching index is returned.

**Example:**

{261072}

Find Index(2)

Result: 1

**Note:** The input value must match the array's data type.

### Contains or Not

Checks whether the specified value exists in the array.

Result:
True /
False

**Note:** The input value must match the array's data type.

### Number Array Properties

### Maximum Value

Returns the largest number stored in the array.

**Note:** This property does not change the array's maximum
size.

### Minimum Value

Returns the smallest number stored in the array.

### Average Value

Returns the average of all numbers in the array.

**Example:**

```
                {
                    2,
                    10,
                    6
                }
```

Result: 6

### Sum

Returns the sum of all numbers in the array.

**Example:**

```
                {
                    12,
                    6
                }
```

Result: 18

### Concatenate

Joins all items into a single text using the specified separator.

**Example:**

```
                {
                    6,
                    10,
                    9,
                    2
                }
```

Separator:
"hi"

Result:
"6hi10hi9hi2"

### Renamed Properties

- **Boolean / Image**
  Exist in the N-th Item → At N
- **Player / Object**
  Random Item → 1 Randomly

## Notes

**Note:** Array size cannot be increased automatically through scripting.

**Note:** Model Array currently has no accessible properties.

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   Not recorded

Contributors
:   ShinSekai & Community

Tested on

Environment
:   Android emulator

**See also**

Related
:   [Text / String](#/api/string), [Number](#/api/number), [Vector](#/api/vector)

Other guides
:   [UniGuideHub](https://uniguidehub.com/docs) Reported

---

## Vector

# Vector

Page:
tested

## Introduction

Vectors represent a point, direction, or magnitude in 2D or 3D space using two (X, Y) or three
(X, Y, Z) numeric components.

**Vector3** is used for 3D world objects — for example in Position, Rotation, and Size
properties.

**Vector2** is used for 2D/UI objects — for example in Position and Size properties.

Properties

### X / Y / Z

Returns the value of the specified axis component.

Can also be used to set/replace the value of that axis.

**Example:**

`Vector 3(200,200,200)`

**Result:**

X → 200

Y → 200

Z → 200

### X

X axis means right and left direction

**Availability**:Vector 2,vector 3

### Y

Y axis Means up and down direction

**Availability**:Vector 2,vector 3

### Z

Z axis means front and back direction

**Availability**:Vector 2

### Vector Length

Returns the magnitude (distance from the origin) of the vector.

**Example:**

`Vector2(2,2)`

**Result:** √(2² + 2²) = √8 ≈ 2.83

```
            Vector 3(200,200,200)
```

**Result:** √(200² + 200² + 200²) = √120000 ≈ 346.41

**Note:** Length uses the Pythagorean theorem extended to 2D/3D — each component is
squared,
summed, then square-rooted: `Length = √(X² + Y² + Z²)`. For Vector2, the
formula
omits Z: `√(X² + Y²)`. Also used for distance measurement, speed calculation
(length
of a velocity vector), and as the divisor when normalizing a vector.

### Normalize

Returns a vector with the same direction as the original, but with its Length scaled down
to
exactly 1.

**Example:**

```
            Vector2(2,2)
```

**Result:** (2/2.83, 2/2.83) ≈ (0.71, 0.71)

```
            Vector 3(200,200,200)
```

**Result:** (200/346.41, 200/346.41, 200/346.41) ≈ (0.58, 0.58, 0.58)

**Note:** Each component is divided by the vector's own Length:
`Normalize = Vector / Length`. Since the result is scaled to Length 1,
Normalize only
preserves **direction**, not magnitude. Commonly used for movement direction, where
only
"which way" matters, not "how far."

### Angle Between Vector

Returns the angle (in degrees) between two vectors, based on their direction only, not
their
length.

**Example:**

`Vector2(2,2)` VS `Vector2(2,-2)`

**Result:** 90° — the two vectors point in genuinely
different
directions.

**Note:** Two vectors that point in the exact same direction (collinear/parallel) will
always
return 0°, even if their lengths are different. Example:

```
Vector2(2,2) VS Vector2(12,12)
```

Result: 0° — same direction, different length only.

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   Not recorded

Contributors
:   ShinSekai & Community

Tested on

Environment
:   Android emulator

**See also**

Related
:   [Number](#/api/number), [Array](#/api/array), [Group Object](#/api/group)

Other guides
:   [UniGuideHub](https://uniguidehub.com/docs) Reported

---

## Debug.print

# Debug.print

Page:
partly tested

debug print used to print value when script is running

note:Debug print cant print array/table value

Written representation:

`Debug.print()`

# create new

use to create new local variable with value,Variables created with Create New are local and can
only be used inside the current script.

Written representation:

`Create new([Name]) = (value)`

# Set

use to set value of variable or object property

if value is a number/Vector "change to" can be change to **"Reduce"(-)** and **"add"(+)**

Note:do not use property block if your variable type is number or string.also different object
has different property check object property instead

Written representation(change variables value):

`Set(value) change to (parameters)`

Note:if your varriable value is array,you must change the value inside an array using property
block

Written representation(object with properties):

`Set(value.property) change to (parameters)`

# execute

use for Calls a method/function from an object

similar to Method ":" in roblox luau

Note:The available methods depend on the selected object

execute with return value for example:**Execute(System):Create models**

can be change to: create(N) as the return value of executing:(system) environment.Create Model
Generate:(model asset) at vector3(X,Y,Z) parent object(object)

N is a local variable who have value model asset

Note:Make sure you publish your model asset first not depend in public/private also you can use
other people asset too

Written representation(without parameters):

`Execute(value.command)`

Written representation(with parameters) :

`Execute(value.command(parameters,parameters-N))`

# tween

tween used to tween object property contains number

Tween able property:3D/2D location,3D/2D Rotation,3D/2D Size,Color,UI Group transparency,UI
transparency,UI object Scale,**and More...**

the property of an object on tween updated Real time

Written representation:

`tween(object.properties) (easing style) change to (parameters) wait (number) sec`

Note:"wait(number) sec" also the duration of tween

Note:tween cannot be stopped when is running

## Easing Style

### Linear/Smooth/Prog

[

](Video/linearDocs1.mp4)

### quadratics 1/2/3

[

](Video/quadraticDocs.mp4)

### return motion 1/2/3

[

](Video/returnMotionDocs.mp4)

### spring return motion 1/2/3

[

](Video/SpringReturnMotionDocs.mp4)

### bounce 1/2/3

[

](Video/BounceDocs.mp4)

# comment

Comments are used to add notes inside scripts.Comments do not affect script execution.

Written representation:Comment(text)

Written representation(with other script):

```` ```
Comment(text)
    Debug.print()
``` ````

## Further Reading

[UniGuideHub · Commands](https://uniguidehub.com/docs/command)

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   Not recorded

Contributors
:   ShinSekai & Community

Tested on

Environment
:   Android emulator

**See also**

Related
:   [Expression](#/api/expression), [Logic](#/api/logic), [Variables](#/api/variables)

Other guides
:   [UniGuideHub](https://uniguidehub.com/docs) Reported

---

## if

# if

Page:
partly tested

IF checks a condition.If the condition is True, the script inside IF will run.If the condition is
False, the script will be skipped.

basic logic operators is equals(=) compare two value and return conditions can compare any value

### Example1:if 2+2 = 4

result=condition:true. because 2+2=4

### Example2:if 3+3 = 4

result=condition:false. because 3+3=6 not 4

### Non-boolean conditions

IF can also check a value that is not a boolean, for example if (text.to number). If the text
cannot be converted to a number, the script inside IF does not run. Tested

Hypothesis: Uni has a "nil" value (nothing) that scripts cannot access directly. Unverified

## else

Else is used when the IF condition is False.Run when all conditions are False

### Example:if 9+9 = 16

result=condition=false.because 9+9=18

## else if

Else If checks another condition when the previous IF or Else If condition is False

```` ```
if (true)
    code...
elseif (true)
    code...
else
    code...
``` ````

## Logic Operators

### And

If one condition is False, the result will be False.

**Example:**

if true and true = true

if true and false = false

if false and false = false

### Or

If one condition is True, the result will be True.

**Example:**

if true or true = true

if true or false = true

if false or false = false

note:"or"&"and" can also be stacked

**Example:**
`if (1=1)and(2=1)`
`if (1=1)or(2=1)`

## Comparison Operators

this comparision only can be used for number type value

### more than

use to check value is more than or not.run script if the value is more than

**Example:**
`if (5>2)`

### less than

use to check value is less than or not.run script if the value is less than

**Example:**
`if (1<3)`

### less or equals

use to check value is less than or equals.run script if the value is more than or equals

**Example:**
`if (1<=3)`

### more or equals

use to check value is more than or equals.run script if the value is less than or equals

**Example:**
`if (5>=3)`

## Expression→boolean→is clone or not

use to checking is the object was created in script or not

## Expression→boolean→Hastag

checking the object has selected tag or not

## Expression→boolean→Delete clone

to delete object was created in script

note:make sure the object you want to delete is object who created in script

## Expression→boolean→Contains Component

to check the object was contains the selected Component or not

## Expression→boolean→chained comparision

chained Comparison only accept number type value and only can use 2 type of comparision operators
less than and less or equals

use for checking chained value is less than others

### Example:0 <= 50 <= 100

0<= 50 = true

50 <= 100 = true

need 2 true condition

# Looping

Loop repeats a block of code multiple times.

## Loop type

Uni has 2 different loop type **immediate excution** and **Frame by Frame**

## Immediate execution

A loop type that repeats without a fixed delay setting.

**Observed behavior:** the gap between two iterations depends on the workload of the loop.
There can be
no gap at all between one iteration and the next. The gap is usually about 0 to 1 delta frame
tick, and it
may also depend on the player's FPS. Partial

**Note:** The delay cannot be changed. The exact value was not measured on more than one
device.

## frame by frame

Runs once every frame,The execution speed depends on the device's FPS

### Example

60 FPS = approximately 60 executions per second.

30 FPS = approximately 30 executions per second.

Note: Performance may vary depending on device FPS.same with immediate execution The delay cannot
be changed and its exact duration is currently unknown

## keep loop until

Repeats the loop while the condition is False

### Example

False → Loop runs.

True → Loop stops.

Note: The loop will only continue while the condition evaluates to False.

## loop any times

repeat the loop any times you want.not depend on conditions

## create new loop trough each item of the

this loop depend of how many item inside the target

Create New is a temporary variable that represents the current item in the loop

### Example:create new(A) loop through each item of the (array global variable)

array global variable={10,2,8}

result:loop 1 A=10,loop 2 A=2,loop
3 A=8

note:local variable value can be Current child(part) of a model or Current value from an array

# Wait

## Wait any Seconds

stop script any secods you want also can use decimal number

## Wait any Frame

stop script any frames you want depend on your FPS

The actual duration depends on the device FPS

note:cant use decimal!

## wait until

stop script until the conditions is true

## wait until recieve broadcast

stop script until self has recieve the selected broadcast

# break

used to stop loop

## Destroyed objects and running loops

**Observed behavior:** a loop that is running on an object keeps running after that object is
destroyed.
Tested

**Warning**

A loop with no stop condition can keep running forever on an object that no longer exists. It
keeps using
performance, and it can keep changing variables. Always give a loop a way to stop, such as a
condition
that checks that the object is still needed.

Such a loop can be ended with [stop all script](#/api/logic/stopallscript).
See also [Object Variable](#/api/variables/objectvariable).

# stop all script

used to stop all active script

**Observed behavior:** it also stops loops that are running on objects that were already
destroyed.
Tested

**Not tested:** whether it only affects the local player or all players. Unverified

## Further Reading

[UniGuideHub · Logic](https://uniguidehub.com/docs/logic)

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   Not recorded

Contributors
:   ShinSekai & Community

Tested on

Environment
:   Android emulator

**See also**

Related
:   [Commands](#/api/commands), [Expression](#/api/expression), [Variables](#/api/variables)

Other guides
:   [UniGuideHub](https://uniguidehub.com/docs) Reported

---

## Current Player

# Current Player

Page:
partly tested

Returns the player currently using the UI. This expression is commonly used to access
player-related data such as name, character, inventory, and custom player values.

this block same as player block and player block only can get from an event who return player
like button UI when button clicked

Note: This expression can only access inside UI scripts.

# Get World Object

Returns a reference to a 3D world object or a 2D UI object. This expression is commonly used to
access object properties, and components.

It can be used to interact with existing objects in the world or retrieve components attached to
an object.

# Property

to get property of object/value.property block also can use to get Player variable and object
variable because its counting as a "property" in Uni

**Example:** to access an Property, select a value/object → Property block → select the
Property you want.

Written reference

```
().properties
```

# Self

Returns the object that owns or executes the current script.

# System

Returns the system object, which provides access to built-in engine features and APIs.

## Properties

System properties is a lighting system and environment

## BGM (Background Music)

Gets or changes the current background music of the map.

**Parameters**:Audio

## BGM Volume

Controls the volume of the background music.

**Range:** 0 - 100

**Note:** The maximum volume is 100.

**Parameters**:Audio

## Sky

Changes the Skybox displayed around the map.

**Note:** The Skybox is a visual background and is separate from Distant View.

**Parameters**:Enum Sky

## Sky Fog Intense

Controls the fog visibility applied to the Skybox.

**Note:** This property only affects the Skybox.

**Parameters**:[Number](#/api/number)

**Info:** Horizon Height is not scriptable in Uni 2.53.

Please submit a report if Horizon Height becomes scriptable in future versions.

## Light Color

Changes the color of the main directional light.

This affects the overall lighting color of the scene.

**Parameters**:Enum Color

## Light Intensity

Controls the brightness of the main light source.

Higher values make the map brighter.

**Parameters**:[Number](#/api/number)

## Light Angle

Controls the vertical position of the light source.

This can be used to simulate sunrise, sunset, or midday lighting.

**Parameters**:[Number](#/api/number)

## Light Direction

Controls the horizontal rotation of the light source.

Changes the direction from which shadows and light are cast.

**Parameters**:[Number](#/api/number)

## Ambient Color

Changes the ambient light color of the scene.

Ambient light affects areas that are not directly lit by the main light.

**Note:** Darker ambient colors may appear more transparent.

**Parameters**:Enum Color

## Distant View

Displays a large decorative 3D background beyond the playable area.

Available types:

- None
- City/Hills
- Space
- Desert

**Parameters**:Enum Distant View

**Note:** Distant View is look like a 3D object and not part of the Skybox.

**Note:** Distant View does not scale with map size. On very large maps, players may be
able to get close to it.

## View Direction

Rotates the Distant View horizontally.

Range: 0° - 360°

**Parameters**:[Number](#/api/number)

## Filter

Applies a visual filter to the rendered scene.

Available modes:

- Normal
- Pixelated

**Parameters**:Enum Filter

**Note:** Filters affect Distant View.

**Note:** Filters do not affect the Skybox.

**Fun Fact:** Pixelated mode may improve performance on some devices.

**Fun Fact:** Pixelated mode adds pixel-style outlines to 3D objects also distant view.

## Floor Size

Controls the size of the base floor.

Available sizes:

- Hide
- Small
- Medium
- Large

**Note:** Floor Size uses presets and cannot be set using Vector3 values.

**Parameters**:Enum Floor SIze

## Floor Color

Changes the color of the floor

**Parameters**:Enum Color

## Tint Mode

Controls how floor coloring is applied.

**Parameters**:Enum Tint Mode

Available modes:

- Overlay
- Tint

## Floor Texture

Changes the texture used by the floor.

**Parameters**:Enum Texture

## Weather

Controls the current weather effect of the map.

Available types:

- None
- Drizzle
- Rain
- Snow

## Fog Color

Changes the color of the fog.

Objects inside the fog will gradually blend with this color.

## Fog Distance

Controls how far the fog starts from the camera.

Higher values make nearby objects disappear into the fog sooner.

## Fog Intense

Controls the visibility and transparency of the fog.

Higher values make the fog stronger and easier to notice.

## Fog Bias

Controls the thickness and density of the fog.

Higher values make the fog appear heavier.

**Note:** Fog effects also affect Distant View objects.

## Command

System command is a built-in commands/methods

## Create model

Creates a model from the selected asset.

**Return Value**:[Object](#/api/group)

### Important:

When you updated your model,its reference in Create model Command still in previously must
being update manually first

## Create Hand Held prop

Creates a prop who can held by players from the selected tool asset

**Return Value**:Prop

## Create character

Creates a character from the selected character asset.

**Return Value**:Character

## 3D bubble

Displays a floating text bubble

## Play Spatial Audio

Plays audio in 3D space.Volume depends on the player's distance from the sound source.

## Play Audio

Play selected audio.make sure you uploaded the audio first

## Execute Script

run sub script inside of our script make sure you edited the sub script first before running
it same as other script

## Play BGM

Play backgroud music

## Pause BGM

Paused BGM it will not reset from the start when played again.

## Stop BGM

Stop BGM, it will reset from the start when played again.

## Stop all Audio

Stop all played audio in our game

This System Command documentation is Not clear yet must have further research

# All Players

Returns a collection containing all players currently in the same server.

Useful for multiplayer features such as broadcasting messages, looping through players, or
applying actions to every player in the game.

type:**array**

## Further Reading

[UniGuideHub · Expressions](https://uniguidehub.com/docs/expression)

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   Not recorded

Contributors
:   ShinSekai & Community

Tested on

Environment
:   Android emulator

**See also**

Related
:   [Commands](#/api/commands), [Group Object](#/api/group), [Variables](#/api/variables)

Other guides
:   [UniGuideHub](https://uniguidehub.com/docs) Reported

---

## Variables

# Variables

Page:
partly tested

Variables are used to store data that can be read or changed during runtime

# Variables Behavior

you can change variable value type trough script when change the parameters with different type
of parameters from value type

Enum values can be stored in variables. However, stored Enum values cannot necessarily be used to
set every Enum property. Currently observed exceptions include Color and Texture

# Variable Availability

Variables Availability in Context

## Model Editor-World Editor

When a model containing Variables is added to the World Editor in Editor Mode, the following
behavior has been observed:

| Resource | Availability |
| --- | --- |
| Global Variable | Available |
| Player Variable | Available |
| object Variable | UnAvailable |

### Observed Behavior:

- Global Variables may display options to create a new variable, rename an existing variable,
  or merge with a variable that has the same name
- Player Variables use a similar mechanism, including the option to merge with an existing
  Player Variable with the same name
- Object Variables are not transferred or made available in this workflow

**Status**:Tested under the observed conditions

## External Editor-World Runtime

When an object is created or generated during Runtime, the following behavior has been observed.

| Resource | Availability | Tested via |
| --- | --- | --- |
| Global Variable | Available | Create Model |
| Player Variable | Available | Generate UI |
| Player Variable | Unavailable | Create Model |
| Object Variable | Available | Create Model |

### Observed Behavior:

- Global Variables are available if a Global Variable with the same name already exists.
- Player Variables are available if a Player Variable with the same name already exists.
- The result for Player Variables depends on the access path.

Research Notes

#### ShinSekai:

I tested Global Variable availability during runtime using the Create Model command,
while Player Variable availability during runtime was tested using the Generate UI command.

These results come from different commands (Create Model and Generate UI) and may not be
directly comparable. Resources not yet tested through a given path are not listed for that
path

Make sure you also conduct the **direct testing!**

# Parameters Type

Parameters type using for declarate Parameters value when created the variables

- Boolean

- Color
- Texture
- Player
- Picture
- Audio
- Clothing
- Prop
- Vehicle
- Active/Animation
- Model

parameters with object type also can store UI object like Ui Button

**Notes**:if your variable parameters type is player you cant change the value to different
value

# Parameters OverWrite

During Runtime testing, Global Variables with matching names were observed to have changes in
their parameter types under certain conditions

For Example

Model editor using player as parameters when World editor use Text as Parameters

Testing Model Editor:Make an Group object in Model editor then created Global variables with
player parameters,and Broadcast with player parameters.
create a script who handle to change the global variables value to player,then create a script
to handle send broadcast with player as a value of parameters

Testing World Editor:Make a Global Variables with Text parameters that have same name with Global
variables you create in Model variables,then do it to Broadcast and broadcast parameters.
create a script who handle to change the global variables value to text,then create a script to
handle send broadcast with text as a value of parameters

To check: create a script who handle to display their value

Then you can see the value can being OverWrite between text and player when in the script editor
it cant being OverWrite

### Disclaimer!

Further testing is required to determine whether these behaviors are consistent across different
configurations

The exact rules governing Global Variable conflicts and parameter type changes have not yet been
fully established

# Global Variables

Stores data that can be accessed from anywhere in your project

**Note:**Enable Sync Variable to synchronize changes with all players in multiplayer

**FunFact:**Can be used for simple client-side logic as a lightweight alternative to Client
Script

# Player Variable

Stores data for a specific player. Each player has their own value

Active Cloud checkbox to make your player data is persistent

**Note:**Cloud variable cannot activated when the parameters/value type is player

**Note:**Can be accessed from player Properties

**Note:**Only affects the player it belongs to

Community reports indicate that Player Variables may occasionally fail to save
data

# Object Variable

Stores data for a specific object

**Note:**Only affects the object it is attached to

**Note:**Different objects can use the same variable name while storing different values

**Note:**Useful for storing object-specific states or properties

## Destroyed objects

**Observed behavior:** the object variables of an object that was destroyed can still be
changed.
Tested

- A loop that was running on the object keeps changing the variable and printing the new
  value.
- An external script (one that is not on the destroyed object) can also still change the
  variable.

The test was about changing values. Reading values from an external script was not recorded
separately.

## Other observed behavior

- Object variables can be used with Tween. Tested
- Object variables can still be changed from outside the object's own events.
  Tested

# Local Variable

Can be created with **Create new**,Variables created with Create New are local and can only be
used inside the current script

[Visit Uni official Variables
documentation(Notion)...](https://uniguidebook.notion.site/Variable-19eac57941ac80889a78f694d42e21b4)

## Further Reading

[UniGuideHub · Variables](https://uniguidehub.com/docs/variables)[UniGuideHub · Broadcast](https://uniguidehub.com/docs/variables/broadcast)

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   Not recorded

Contributors
:   ShinSekai & Community

Tested on

Environment
:   Android emulator

**See also**

Related
:   [Commands](#/api/commands), [Expression](#/api/expression), [Logic](#/api/logic)

Other guides
:   [UniGuideHub](https://uniguidehub.com/docs) Reported

---

## Group Object

# Group Object

Page:
tested

## Introduction

Group is a basic part used to build objects and environments in your world.
UNI provides multiple variations of Part.

## Position

Current local position of the Group relative to its parent.

**Parameters:** Vector3

## World Position

Current world position of the Group, taking its parent's transform
into account.

**Parameters:** Vector3

## Rotation

Current local rotation of the Group relative to its parent.

**Parameters:** Vector3

**Known Issue:**
Continuously changing Rotation in a loop may cause unexpected
rotation behavior around certain values. One observed case occurs
around `(90, 0, 181)`, where the Group may repeatedly
switch between `(90, 0, 0)` and
`(90, 0, 181)`. The exact cause is currently unknown.

## World Rotation

Current world rotation of the Group, taking its parent's rotation
into account.

**Parameters:** Vector3

## Scale

Current size of the Group on the X, Y, and Z axes.

**Parameters:** Vector3

## Forward

Returns the Group's forward direction based on its current rotation.
Each component of the Vector3 is between -1 and 1.
The value represents a direction, not a world position, and is not
affected by the Group's Scale.

**Parameters:** Vector3

**Use Case:**
To get a concrete position one unit in front of the Group, add
Forward to its Position:

```
Create New([Concrete front]) = Group.Position + Group.Forward
```

## Right

Returns the Group's right direction based on its current rotation.
Each component of the Vector3 is between -1 and 1.
The value represents a direction, not a world position, and is not
affected by the Group's Scale.

**Parameters:** Vector3

**Use Case:**
To get a concrete position one unit to the right of the Group, add
Right to its Position:

```
Create New([Concrete Right]) = Group.Position + Group.Right
```

## Up

Returns the Group's upward direction based on its current rotation.
Each component of the Vector3 is between -1 and 1.
The value represents a direction, not a world position, and is not
affected by the Group's Scale.

**Parameters:** Vector3

**Use Case:**
To get a concrete position one unit above the Group, add Up to its
Position:

```
Create New([Concrete Up]) = Group.Position + Group.Up
```

## Color

Current color of the Group.

**Parameters:** Enum

## Texture

Current texture applied to the Group.

**Parameters:** Enum

## Enable Collision

Determines whether the Group can collide with other objects.

**Parameters:** [Boolean](#/api/variables/parameterstype)

## Collide With Camera

Determines whether the camera can collide with the Group.
When disabled, the camera can pass through the Group.

**Parameters:** [Boolean](#/api/variables/parameterstype)

## Is Active

Determines whether the Group is active in the world.
When set to false, the Group becomes inactive and is no longer
visible in the world.

**Parameters:** [Boolean](#/api/variables/parameterstype)

**Note:**
The following properties are currently not scriptable:

- Tint Mode
- Tiling Mode
- Tiling Value

These properties are available in the UNI editor but cannot be
accessed or modified through scripting.

## Destroy Self

Destroys the Group and removes it from the world.

Activated When destroyed Event

## Send Broadcast

Sends a broadcast signal.

## Add Tag

Adds a tag to the Group.

**Parameters**:[String](#/api/string)

## Remove Tag

Removes a specific tag from the Group.

**Parameters**:[String](#/api/string)

## Has Tag

Checks whether the Group has a specific tag.

**Parameters**:[String](#/api/string)

**Return Value**:[Boolean](#/api/variables/parameterstype)(true/false)

## Events

### When Object is Created

Triggered when the object is created in the world

**Returns Value:**None

**Availability:** Model Editor and World/Game Editor

### When Destroyed

Triggered when the object is destroyed using the Destroy Self command or other method

**Return Value:** None

**Availability:** Model Editor and World/Game Editor

### When Broadcast Recieve

Triggered when the object receives a broadcast message

**Availability:** Model Editor and World/Game Editor(For Group)

[Visit Uni official Group documentation(Notion)...](https://uniguidebook.notion.site/Group-77411f92584d4ddbbc3ea479d8ddf3d3)

## Further Reading

[UniGuideHub · Components](https://uniguidehub.com/docs/components)

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   Not recorded

Contributors
:   ShinSekai & Community

Tested on

Environment
:   Android emulator

**See also**

Related
:   [Trigger](#/api/trigger), [Detectable
    Component](#/api/detectable), [Expression](#/api/expression)

Other guides
:   [UniGuideHub](https://uniguidehub.com/docs) Reported

---

## Trigger

# Trigger

Page:
tested

## Introduction

The Trigger component allows an object to detect other objects that enter or exit its trigger
area

It can be used to detect objects based on the selected Trigger Mode and execute scripts when a
detection event occurs

## How to Access

### Added Trigger directly

Added trigger direcly from Component Panel:

- automatically Created Group Object Who has Trigger Component
- Created script template in Event automatically

### On trigger Enter Event Script Template:

Written representation

`set(self.group.color) change to color(red)`

### On trigger Exit Event Script Template:

Written representation

`set(self.group.color) change to color(green)`

### Adding Trigger to an Existing Group Object

The Group Object is created first, then the Trigger Component is added manually:

- Trigger Component Added to the selected group
- Script Template not going to be added like "added trigger direcly" Workflow

[Uni official trigger documentation(Notion)...](https://uniguidebook.notion.site/Trigger-be17a1c20d8746f8acfb7f007e98d777)

## Behavior

The Trigger component detects objects within its defined area

When an object enters or exits the trigger area, the corresponding event can be triggered

- On Trigger Enter: Triggered when an object enters the trigger area
- On Trigger Exit: Triggered when an object leaves the trigger area

The Trigger component can use different detection modes to determine which objects can activate
its events

the trigger cant detect object itself that attached to the trigger

the trigger cant detect an object with Collision false even the object has detectable component

### Transform behavior

When the trigger is attached to an object

Trigger size,position & rotation is depent on object itself who attached to the trigger

Rotation is affect to trigger hitbox

## Community Report

### Trigger Interaction During Flight and Ragdoll

A community member reported a potential issue involving Trigger interactions while a player is in
Flight or Ragdoll mode

According to the report, when a player in Flight or Ragdoll mode touches a Trigger, the Trigger
may fail to activate its expected behavior

Verification Status: Not directly tested

**Note**: This behavior is based on a community report and has not been independently
reproduced. It should not be considered a confirmed Trigger limitation

# Is active

Determines whether the Trigger component is active

Parameters: Boolean

# Trigger mode

Determines how the Trigger component detects objects

## Modes:

- **All**:Detects all characters and objects with Detectable component

**Notes**:The default this mode is only to detect character who entered or leave the
trigger

**Notes**:Make sure your group Object has **Detectable Component** if you want your
group object can detected by Trigger component

- **Tag**:detect all object who contains a specified tag

**Note**:This property is Non-scriptable

# Trigger tag

Specifies the tag used to filter objects when Trigger Mode is set to Tag

Only can contains 1 tag

**Notes**:if your object is group object,your object must have **Detectable Component**
and specified tag

**Notes**:character cant be detected if the character doesnt have a specified tag

Parameters:string

# Shape

Determines the shape of the Trigger detection area

Shapes:

- Cube
- Sphere
- Capsule

**Note**:This property is Non-scriptable

## Events

| Event Name | Return Value | Parameters | Description |
| --- | --- | --- | --- |
| On Trigger Enter | Object in event | Object | Object who entered the trigger |
| On Trigger Exit | Object in event | Object | Object who exited the trigger |

### Trigger Requirements

| Trigger Mode: All | | |
| --- | --- | --- |
| Requirements | Group Object | Character |
| Detectable Component | Required | Not Required |
| Collision | Enabled | Enabled |
| Trigger Mode: Tag | | |
| Requirements | Group Object | Character |
| Detectable Component | Required | Not Required |
| Collision | Enabled | Enabled |
| Specific Tag | Required | Required |

### On Trigger Enter

**Conditions**: By default, this event is triggered when a Character enters the Trigger area.

Group Objects require the Detectable component to trigger this event.

### On Trigger Exit

**Conditions**: Triggered when a detected Object leaves the Trigger area.

**Official Notes**: This event can also be triggered when an Object is teleported outside the
Trigger area.

## Further Reading

[UniGuideHub · World Events](https://uniguidehub.com/docs/events)[UniGuideHub · Components](https://uniguidehub.com/docs/components)

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   Not recorded

Contributors
:   Community

Tested on

Environment
:   Android emulator

**See also**

Related
:   [Detectable Component](#/api/detectable), [Group
    Object](#/api/group)

Other guides
:   [UniGuideHub](https://uniguidehub.com/docs) Reported

---

## Detectable Component

# Detectable Component

Page: tested

## Introduction

Detect able component can be used to Can be Detected by **Trigger Component** to trigger the
event
when group object who contains Detectable component is enter and exit the trigger

## How to Access

Add the Detectable component to a Group Object that should be detected by a Trigger.

Properties

### Active

Determines whether the Detectable component is active

Detect able component must be in active true to Force the trigger

**Parameters**:[Boolean](#/api/variables/parameterstype)

[Uni official Detectable
documentation(Notion)...](https://uniguidebook.notion.site/Detectable-144ac57941ac80839145d49164d83ef6)

## Further Reading

[UniGuideHub · Components](https://uniguidehub.com/docs/components)

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   Not recorded

Contributors
:   ShinSekai & Community

Tested on

Environment
:   Android emulator

**See also**

Related
:   [Trigger](#/api/trigger), [Group Object](#/api/group)

Other guides
:   [UniGuideHub](https://uniguidehub.com/docs) Reported

---

## World Camera

# World Camera

Page: tested

## Introduction

The World Camera component allows creators to place multiple cameras in the scene, each with its
own viewing direction or target object.

Players can switch between different World Cameras through scripts to create various camera
effects, such as custom viewpoints, surveillance cameras (CCTV), cutscenes, and alternative
gameplay perspectives.

The World Camera only affects the camera perspective of the specific player using it. It does not
directly change the camera perspectives of other players.

## How to Access

You can add a World Camera through the Asset Panel:

- Open the Asset Panel.
- Navigate to the Device tab.
- Find the Others category.
- Select the Camera block.

The camera will be placed in the world and can be repositioned to adjust its viewing direction.

## Properties

The Camera component provides several properties that control its viewing direction, target,
distance, and player interaction.

| Property | Type | Description |
| --- | --- | --- |
| Preset | Enum | Selects a predefined camera configuration. |
| Target | Object | Specifies the object the camera follows and looks at. |
| FOV | Number | Controls the camera's Field of View. |
| Distance | Number | Controls the distance between the camera and its target. |
| Vertical Axis | Number | Controls the vertical rotation angle around the target (X-axis rotation). |
| Horizontal Axis | Number | Controls the horizontal rotation angle around the target (Y-axis rotation). |
| Screen Center Y | Number | Determines the vertical position of the target object on the screen. |
| Offset | Vector3 | Adds an additional positional offset after the camera calculations. |
| Can Zoom | Boolean | Determines whether the player can zoom the camera using two-finger gestures. |
| Can Rotate V | Boolean | Determines whether the player can rotate the camera vertically by dragging. |
| Can Rotate H | Boolean | Determines whether the player can rotate the camera horizontally by dragging. |
| Collision Detect | Boolean | Controls camera collision detection when objects obstruct the camera's view. |

## Camera Presets

Available camera presets:

- FirstPerson
- Free
- OverShoulder
- OverHead
- Oblique45
- Horizontal2D

Additional presets observed during testing:

- Advanced
- Orbit Camera

Note: Advanced and Orbit Camera have been observed in the Set Camera Type command parameters.
Their exact behavior and availability through the Camera component have not been fully verified.

**Parameter**:Enum

## Follow / Target Behavior

The Target property determines which object the camera follows and looks at.

Behavior:

- When a target is assigned, the camera follows the target’s movement.
- The camera position is calculated using its camera properties, including Distance, Vertical
  Axis, and Horizontal Axis.
- When a target is assigned, the camera cannot be freely repositioned independently of its
  target.
- When no target is assigned, the camera can move freely around the scene.

**Parameter**:Object

## FOV

Controls the camera's Field of View.

- Observed range: 10–160

**Parameter**:Number

## Distance

Controls the distance between the camera and its target.

- Observed range: 0.5–10
- Distance does not appear to change when the camera is zoomed through player input.
- Distance represents the minimum distance between the camera and its target.

**Parameter**:Number

## Vertical Axis

Controls the vertical rotation angle of the camera around its target.

- Observed range: -80 to 80

**Parameter**:Number

## Horizontal Axis

Controls the horizontal rotation angle of the camera around its target.

- Observed range: -180 to 180
- The horizontal rotation value is clamped within the specified range.
- When the camera reaches either horizontal limit, custom rotation can use the opposite value
  to maintain continuous rotation.

**Parameter**:Number

## Screen Center Y

Determines the vertical position of the target object on the player's screen.

- Observed range: 0–1.5
- 0 = Top edge of the screen
- 0.5 = Center of the screen
- 1 = Bottom edge of the screen
- Unlike Offset, Screen Center Y is independent of the camera’s distance. This allows the
  target object to remain at a specific vertical screen position regardless of camera
  distance.

**Parameter**:Number

## Offset

Adds an additional positional offset after the camera calculates its position using the other
camera properties.

- Offset does not appear to change when the camera is rotated.
- Offset does not appear to change when the camera is zoomed.

**Parameter**:Vector3

## Can Zoom

Determines whether players can zoom the camera using two-finger gestures.

**Parameter**:Boolean

## Can Rotate V / Can Rotate H

Controls whether players can rotate the camera through dragging.

- Can Rotate V: Enables vertical camera rotation.
- Can Rotate H: Enables horizontal camera rotation.
- These properties can be disabled when implementing custom camera rotation through scripts.

**Parameter**:Boolean

## Collision Detect

Controls camera collision detection when objects obstruct the camera's view.

- UniGuideHub describes this property as automatically moving the camera forward when an
  object blocks the view.
- Community testing has also produced observations suggesting that enabling Collision Detect
  may allow the camera to pass through objects with collision enabled.
- These observations are inconsistent. Further testing is required to establish the exact
  behavior.

**Parameter**:Boolean

## Events

None.

The World Camera component does not provide any documented events.

## Commands

The World Camera can be controlled through commands under the Player and Camera-related command
categories.

### Change Camera

Changes the current camera perspective of a specified player to a selected World Camera.

This command is used to switch between cameras placed in the scene.

Category: Player → Player Camera

### Set Camera Type

Changes the camera to a predefined camera mode.

If the Camera object is empty, this command does not work.

| Parameter | Parameter | Description |
| --- | --- | --- |
| Camera Type | Enum | Selects the camera preset. |

Available parameters:

- Free
- Over shoulder
- First-Person
- Horizontal 2D
- Oblique 45°
- Overhead
- Advanced
- Orbit Camera

Written representation:

```
Execute((Camera). Set Camera Type(Camera Type))
```

### Camera Shake

Applies a camera shake effect to the player's camera.

Written representation:

```
Execute((Camera). Camera Shake(Mode, Intensity, Speed, Shake Time, Recovery Time))
```

| Parameter | Parameters | Description |
| --- | --- | --- |
| Mode | Enum | Selects the camera shake style. |
| Intensity | Number | Controls the intensity of the shake effect. |
| Speed | Number | Controls the speed of the shake effect. |
| Shake Time | Number | Determines how long the shake effect lasts. |
| Recovery Time | Number | Determines the recovery duration after the shake effect. |

### Available Modes

- 6D Shake
- Standard Mild
- Standard Strong
- Standard Extreme
- Telephoto Mild
- Telephoto Strong
- Wide-Angle Mild
- Wide-Angle Strong

### Parameter Ranges

| Parameter | Observed Range |
| --- | --- |
| Intensity | 0–10 |
| Speed | 0–99 |
| Shake Time | 0–99 |
| Recovery Time | 0–99 |

## Camera Properties Through Scripts

Camera properties can be accessed and modified through the Set command.

The properties listed below have been observed to support both reading and modifying their
values.

| Property | Type |
| --- | --- |
| Preset | Enum |
| Target | Object |
| FOV | Number |
| Distance | Number |
| Vertical Axis | Number |
| Horizontal Axis | Number |
| Screen Center Y | Number |
| Offset | Vector3 |
| Can Zoom | Boolean |
| Can Rotate V | Boolean |
| Can Rotate H | Boolean |
| Collision Detect | Boolean |

Note: Property availability and behavior may depend on the selected Camera object and scripting
context.

## Use Cases

### Custom Camera Rotation

Contributor: ShinSekai · Environment: Emulator-Android (Android) · UNI 2.54.2
· 08/12/2026

Custom camera rotation allows creators to control camera movement through scripts instead of
relying on the built-in drag rotation.

This approach uses the Vertical Axis and Horizontal Axis properties to reproduce the camera
rotation behavior.

It can be useful for implementing custom camera controls, particularly in games that require more
specific camera behavior.

#### Requirements

- Disable Can Rotate V.
- Disable Can Rotate H.
- Use a touch or pointer movement event to obtain movement values.
- Update the camera’s Horizontal Axis and Vertical Axis through scripts.

#### Example Logic

The following is a written representation of the general implementation.

1. Create local variables

```
Create new(Sensitivity) = 0.2
Create new([X]) = (Last Offset.Vector X)
Create new([Y]) = (Last Offset.Vector Y)
```

2. Update horizontal rotation

```
Set((Current Player).Player Camera.Current Camera.Camera.Horizontal Axis) Add (X * Sensitivity)
```

3. Update vertical rotation

```
Set((Current Player).Player Camera.Current Camera.Camera.Vertical Axis) Add (Y * Sensitivity).Opposite Value
```

#### Horizontal Rotation Limits

The Horizontal Axis is limited to -180 and 180.

To maintain continuous horizontal rotation, the value can be adjusted when reaching either limit.

Observed logic:

- When Horizontal Axis reaches -180, change it to its opposite value.
- When Horizontal Axis reaches 180, change it to its opposite value.

#### Full Script written

```
When touch move (Current Position) (last Offset) (origin offset)

Create new([Sensitivity]) = 0.2
Create new([X]) = (Last Offset.Vector X)
Create new([Y]) = (Last Offset.Vector Y)

Set((Current Player).Player Camera.Current Camera.Camera.Horizontal Axis) Add ([X] * Sensitivity)
Set((Current Player).Player Camera.Current Camera.Camera.Vertical Axis) Add (([Y] * Sensitivity)).Opposite Value

if (((Current Player).Player Camera.Current Camera.Camera.Horizontal Axis) = (-180))
    Set((Current Player).Player Camera.Current Camera.Camera.Horizontal Axis) change to ((Current Player).Player Camera.Current Camera.Camera.Horizontal Axis).Opposite Value
else if (((Current Player).Player Camera.Current Camera.Camera.Horizontal Axis) = (-180))
    Set((Current Player).Player Camera.Current Camera.Camera.Horizontal Axis) change to ((Current Player).Player Camera.Current Camera.Camera.Horizontal Axis).Opposite Value
```

#### Optional: Player Rotation Settings

You can use Player Variables to allow individual players to enable or disable horizontal and
vertical camera rotation.

For example:

- Can Rotate X (Boolean)
- Can Rotate Y (Boolean)

Check these variables before modifying their corresponding camera axes.

This allows players to independently control horizontal and vertical camera rotation.

You can also store Sensitivity in a Player Variable to allow each player to customize their
camera sensitivity.

#### Full Script written

```
When touch move (Current Position) (last Offset) (origin offset)

Create new([Sensitivity]) = 0.2
Create new([X]) = Last Offset.Vector X
Create new([X]) = Last Offset.Vector Y

if (((Current Player).Player var.Can Rotate X) = (true))
    Set((Current Player).Player Camera.Current Camera.Camera.Horizontal Axis) Add ([X] * Sensitivity)

if (((Current Player).Player var.Can Rotate Y )= (true))
    Set((Current Player).Player Camera.Current Camera.Camera.Vertical Axis) Add (([Y] * Sensitivity)).Opposite Value

if (((Current Player).Player Camera.Current Camera.Camera.Horizontal Axis) = (-180))
    Set((Current Player).Player Camera.Current Camera.Camera.Horizontal Axis) change to ((Current Player).Player Camera.Current Camera.Camera.Horizontal Axis).Opposite Value
else if (((Current Player).Player Camera.Current Camera.Camera.Horizontal Axis) = (-180))
    Set((Current Player).Player Camera.Current Camera.Camera.Horizontal Axis) change to ((Current Player).Player Camera.Current Camera.Camera.Horizontal Axis).Opposite Value
```

Note: The written representation is a reference to UNI Script Blocks, not valid UNI syntax.

## Notes

- Camera rotation and zoom behavior may differ depending on the selected camera preset.
- The Camera component does not provide documented events.
- Some camera properties have been tested through direct scripting and may require further
  verification.
- Collision Detect behavior requires additional testing.
- Advanced and Orbit Camera have been observed in command parameters, but their full behavior
  has not been documented.

## References

Community Research and Testing: ShinSekai

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   Not recorded

Contributors
:   ShinSekai & Community

Tested on

Environment
:   Android emulator

**See also**

Related
:   [Expression](#/api/expression), [Learning
    Roadmap](#/guide/learning-roadmap)

Other guides
:   [UniGuideHub](https://uniguidehub.com/docs/components/world/camera) Reported

---

## UI System

# UI System

The UI System describes the general behavior of UNI's user
interface, including its coordinate system, screen aspect
ratios, rendering order, and UI Object sizing.

## Coordinate System

UNI uses a coordinate system where the origin point
`(0, 0)` is located at the center of the screen.

### Vector2 Direction

| Direction | Axis | Value |
| --- | --- | --- |
| Right | X | Positive (+) |
| Left | X | Negative (-) |
| Up | Y | Positive (+) |
| Down | Y | Negative (-) |

### Coordinate Examples

- `(0, 0)`: Screen center.
- `(+X, +Y)`: Top-right.
- `(-X, +Y)`: Top-left.
- `(+X, -Y)`: Bottom-right.
- `(-X, -Y)`: Bottom-left.

## Screen Aspect Ratios

UNI provides several screen aspect ratio presets in the editor.
Each preset represents a different screen dimension.

| Aspect Ratio | Resolution |
| --- | --- |
| 20:9 | 2400 × 1080 |
| 19:9 | 2280 × 1080 |
| 18:9 | 2160 × 1080 |
| 16:9 | 1920 × 1080 |
| 4:3 | 1440 × 1080 |

**Warning**

UNI does not automatically adjust UI Object dimensions
based on the screen aspect ratio. UI layouts may appear
differently across devices with different aspect ratios.
Consider the target screen dimensions when designing
your UI.

## UI Rendering Order

UNI uses two separate mechanisms to determine the display
order of UI elements: UI Object Z-Index and Layer Stacking Order.

### UI Object Z-Index

UI Object Z-Index determines the display order between
UI Objects within the same Layer.

### Layer Stacking Order

Layer Stacking Order determines which Layer appears above
or below another Layer.

For example, if Layer 2 is positioned above Layer 1,
UI Objects inside Layer 2 can cover UI Objects inside
Layer 1. Moving Layer 2 below Layer 1 reverses this order.

## UI Object Sizing and Scaling

UI Objects have two sizing properties: `Size`
and `Scale`. Both properties work together
to determine the final dimensions of a UI Object.

### Size

Size defines the intended base dimensions of a UI Object
before the Scale multiplier is applied.

### Scale

Scale acts as a multiplier applied to the Size property.
The resulting dimensions are calculated by multiplying
Size by Scale.

**Formula:**

```
Final Size = Size × Scale
```

### Scaling Examples

| Size | Scale | Final Size |
| --- | --- | --- |
| 500 | 1.0 | 500 |
| 500 | 0.5 | 250 |
| 500 | 0.1 | 50 |
| 500 | 0.05 | 25 |

### Minimum UI Object Size

## Built-in UIs: Default UI and None UI Partial

Uni has two built-in UIs. Both cannot be deleted and do not accept scripts or UI objects. A player
can be
switched to them with a command. These results were observed in the editor and have not been fully
verified in gameplay.

| Property | Default UI | None UI |
| --- | --- | --- |
| Movement controls (joystick, jump) | Available | Unavailable |
| Remaining buttons | Toolbar, Uni Shop, HP, Chat, Menu, Settings, Feedback, FPS display (depends on settings), etc. | Uni Shop, HP, Menu, FPS display (depends on settings) |
| Can be deleted | No | No |
| Can have scripts or UI objects added | No | No |
| Can be switched back from a non-UI event | Yes | Yes |

### UI Default preview

### UI None preview

### Observed Behavior:

- Default UI keeps the standard controls but removes the world's custom UI, so gameplay that
  depends on
  that UI can break.
- None UI removes movement controls entirely, so the player cannot move until the UI is switched
  back.
- A player can be switched back from a non-UI event that has access to the player, for example
  through
  `All Player > Player > Player UI`.
- If the UI is set continuously in a loop, logging in again does not help and the player has to
  join a
  different server. Unverified

**Note:** None UI was not available on at least one other account that was checked, so it may
not be present for every account. The cause is not known.
Unverified

**Warning**

UI events cannot switch a player back from these UIs, because they do not accept scripts. If a
world has
no non-UI path to switch the UI back, the player stays on it. Always provide a way back before
switching players to Default UI or None UI.

Based on testing, UNI enforces a minimum UI Object dimension
of `25` on each axis.

If the resulting size of either the X or Y axis falls below
25, UNI automatically clamps that axis to 25.

For example, if the resulting dimensions are
`20 × 100`, UNI converts them to
`25 × 100`.

The effective minimum Scale depends on the base Size.
For example, a Size of 500 requires a Scale of 0.05
to produce a dimension of 25.

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   December 20,2026

Contributors
:   ShinSekai, Community

Tested on

Environment
:   Android emulator

---

## Learning Roadmap

# Learning Roadmap

A suggested order for learning Uni scripting. Each step builds on the one before it.

1. **Basic parameters and values.** Learn [Text (String)](#/api/string), Boolean, [Number](#/api/number) and [Object](#/api/group) first. These are the
   basic parameter types and you will use them constantly.
2. **Script fundamentals: [Commands](#/api/commands).** Learn how to change objects
   ([Set](#/api/commands/set)), create variables ([Create new](#/api/commands/createnew)) and keep scripts organized and tidy with [Comment](#/api/commands/comment).
3. **[Expression](#/api/expression).** It is closely tied to Commands: [Get world object](#/api/expression/getworldobj), [Current player](#/api/expression/currentplayer), [Property](#/api/expression/property) and more.
4. **[Logic](#/api/logic).** Last, because it is the hardest to understand. It is
   also the most important script: it keeps the game from breaking and from being tampered with
   carelessly. Start with [if](#/api/logic/if).
5. **Components.** Then use everything above with [Trigger](#/api/trigger), [Detectable](#/api/detectable) and [Camera](#/api/camera).

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   Not recorded

Contributors
:   ShinSekai, Community

Tested on

Environment
:   Android emulator

**See also**

Related
:   Not specified

Other guides
:   Not specified

---

## Rich Text Formatting

# Rich Text Formatting

Page: partly tested
TMP reference

## Introduction

UNI text supports rich text tags for modifying text appearance and layout,
including colors, alignment, character formatting, spacing, and positioning.

Its behavior is similar to Unity's TextMesh Pro rich text system.
The official TextMesh Pro documentation is used as a reference for
describing the expected behavior of each tag.

However, UNI's implementation may differ from TextMesh Pro.
The expected behavior described here is a reference, not confirmation
that every tag works identically in UNI.

References:
[Rich Text](https://docs.unity3d.com/Packages/com.unity.textmeshpro@3.2/manual/RichText.html)
and
[Supported Rich Text Tags](https://docs.unity3d.com/Packages/com.unity.textmeshpro@3.2/manual/RichTextSupportedTags.html).

## Behavior

- Rich text tags can modify text appearance and layout without
  changing the original text content.
- Some tags do not require closing tags, such as hexadecimal color tags.
  Their formatting can continue until another formatting tag overrides it.
- Closing tags are supported for paired formatting tags.
  Closing one formatting tag does not necessarily disable other active formatting.
- Some tags are accepted but their actual functionality has not been
  fully confirmed.

## Supported Tags

The following table compares observed UNI behavior with the expected
behavior described in the TextMesh Pro documentation.

| Syntax | UNI Behavior | Expected Behavior (TMP) |
| --- | --- | --- |
| `<#RGB>` | Tested Changes text color using a 3-digit hexadecimal value. | Shorthand hexadecimal color format. Each digit represents a color channel. |
| `<#RGBA>` | Tested Changes text color and opacity using a 4-digit hexadecimal value. | Shorthand hexadecimal color format with alpha. |
| `<#RRGGBB>` | Tested Changes text color using a 6-digit hexadecimal value. | Changes text color using a hexadecimal RGB value. |
| `<#RRGGBBAA>` | Tested Changes text color and opacity using an 8-digit hexadecimal value. | Changes text color and alpha using an RGBA hexadecimal value. |
| `<color=HEX>` | Tested Changes text color using a hexadecimal value. | Changes text color. TMP also supports color names and alpha values. |
| `<alpha=#XX>` | Tested Changes text opacity using a 2-digit hexadecimal alpha value. | Changes text opacity using a hexadecimal alpha value. |
| `<align=left|center|right|justified|flush>` | Tested Changes horizontal text alignment. | Changes horizontal alignment. Supported values include left, center, right, justified, and flush. |
| `<b>` | Tested Makes text bold. | Renders text in boldface. |
| `<i>` | Tested Makes text italic. | Renders text in italics. |
| `<u>` | Tested Underlines text. | Draws a line below the text. |
| `<s>` | Tested Applies strikethrough formatting. | Draws a line across the text. |
| `<smallcaps>` | Tested Applies small capitals formatting. | Converts text to uppercase before rendering, according to the TMP reference. |
| `<allcaps>` | Tested Converts text to uppercase. | Converts text to uppercase. |
| `<uppercase>` | Tested Converts text to uppercase. | Converts text to uppercase. |
| `<lowercase>` | Tested Converts text to lowercase. | Converts text to lowercase. |
| `<sub>` | Tested Converts text to subscript. | Renders text as subscript. |
| `<sup>` | Tested Converts text to superscript. | Renders text as superscript. |
| `<size=n>` | Tested Changes text size. Integer, decimal, and negative values are accepted. Negative values appear to behave like their positive equivalents. | Changes the font size of the specified text. |
| `<line-height=n>` | Tested Changes line height. | Modifies line height relative to the font asset's default. |
| `<cspace=n>` | Tested Changes character spacing. | Changes the spacing between characters. |
| `<mspace=n>` | Tested Changes character spacing to use monospace-style spacing. | Overrides character spacing to render text in monospace. |
| `<space=n>` | Tested Adds horizontal spacing. | Adds a horizontal offset before the remaining text. |
| `<margin=n>` | Tested Changes text margins. | Sets horizontal margins. |
| `<margin-left=n>` | Tested Changes the left margin. | Sets the left margin independently. |
| `<margin-right=n>` | Tested Changes the right margin. | Sets the right margin independently. |
| `<indent=n>` | Tested Adds indentation to text. | Indents text until the next hard line break. |
| `<line-indent=n>` | Tested Changes line indentation. | Indents the first line after each hard line break. |
| `<width=n>` | Tested Changes text width. | Changes the horizontal size of the text area. |
| `<pos=n>` | Tested Changes horizontal text position. | Sets the horizontal caret position on the current line. |
| `<voffset=n>` | Tested Changes vertical text offset. | Offsets the text baseline vertically. |
| `<rotate=n>` | Tested Rotates characters. | Rotates each character around its center. Positive values rotate counter-clockwise, while negative values rotate clockwise. |
| `<scale=n>` | Tested Changes character scale. The observed result can stretch text horizontally. | No equivalent tag is listed in the referenced TMP 3.2 supported-tag table. |
| `<nobr>` | Tested: does not work Text can still wrap to another line. | Keeps the enclosed text segment together without line wrapping. |
| `<noparse>` | Tested: does not work Does not prevent rich text parsing. | Prevents enclosed text from being parsed as rich text tags. |
| `<br>` | Tested Inserts a line break. | Forces a line break. |
| `<page>` | Accepted; behavior unclear The tag is accepted, but its actual page-break behavior has not been confirmed. | Adds a page break. TMP requires the text overflow mode to be set to Page. |
| `<sprite=index>` | Accepted; behavior unclear The tag is accepted, but sprite rendering has not been fully confirmed. | Inserts a sprite from a sprite asset by index or name. |
| `<link>`, `<link=id>` | Accepted; behavior unclear The tag is accepted, but interactive link behavior has not been confirmed. A URL placed in the tag does not automatically open a webpage in the observed test. | Assigns a link ID to a text segment. TMP can expose link information for interaction through scripting. |
| `<mark=#HEX>` | Tested Highlights the text background. Supports 6-digit and 8-digit hexadecimal values. | Highlights text using a colored overlay. |
| `<style=Title|H1|H2|H3|Quote|Link|Default|Normal>` | Tested Applies a preset text style. H1 displays an additional asterisk-like marker in the observed result. | Applies a custom text style defined in a TMP style sheet. The available styles depend on the configured style sheet. |
| `<font="default">` | Tested The default font name is accepted. Other tested font names did not work. | Changes the text font using a font asset. |
| `<font-weight=n>` | Accepted; no visible effect The tag is accepted, but no visible formatting change was observed. | Changes font weight using weights defined in the font asset. |

## Known Limitations

- `<nobr>` does not prevent line wrapping in the
  observed UNI behavior.
- `<noparse>` does not disable rich text parsing
  in the observed UNI behavior.
- `<gradient>` does not produce the expected
  gradient effect.
- `<outline>` and `<underlay>`
  did not produce the expected effects in testing.
- Some accepted tags, such as `<page>`,
  `<sprite>`, and `<link>`,
  still require further testing to confirm their actual behavior.

## Notes

If you display text entered by players, consider sanitizing the input
before displaying it. Rich text tags can modify text appearance and
layout, so untrusted input should not be treated as plain text.
General security consideration

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   Not recorded

Contributors
:   ShinSekai, Community

Tested on

Environment
:   Android emulator

**See also**

Related
:   [Text / String](#/api/string)

Other guides
:   Not specified

---

## UI Base

# UI Base

Page: partly tested

UI Base controls the background of a UI, built-in interface buttons, layers, and touch events.
Player.UI, which provides access to UI instances and Controller UI settings belonging to the
current player, is documented on the [Player page](#/api/player/ui). Layers are
documented on the [Layer page](#/api/layer).

## How to Access

Through **Player.UI**: **Current UI** or **UI-N / UI name** (see the
[Player page](#/api/player/ui)). Inside a UI Base event, Current UI works like a self
block and returns the UI Base of the current UI.

## Properties

| Property | Type | Description |
| --- | --- | --- |
| Name | String | The name of the UI. Unscriptable. |
| Color | Enum color | Sets the UI background color. |
| Alpha | Number | Controls the UI background transparency. |
| Store | Boolean | Shows or hides the built-in Store button. |
| Suit | Boolean | Shows or hides the built-in Suit button. |
| Backpack | Boolean | Shows or hides the built-in Backpack button. |
| Layer-N (layer name) | Layer | A layer of the UI. See the [Layer page](#/api/layer). |

Full Properties Reference

### Name

The name of the UI. It is listed in the official documentation as a property.

**Type:** String.

**Note:** The UI name is shown as a property but it cannot be accessed through scripts.

### Color

Sets the background color of the UI Base.

The background color does not cover other UI objects.

**Type:** Enum color.

### Alpha

Controls the transparency of the UI Base background.

- **Type:** Number.
- **Editor range:** 0–100.
- **Script range:** No defined range.
- Values below 0 behave like 0.
- Values above 100 behave like 100.

### Store

Controls the visibility of the built-in Store button.

`true` shows the button. `false` hides it.

**Type:** Boolean.

### Suit

Controls the visibility of the built-in Suit button.

`true` shows the button. `false` hides it.

**Type:** Boolean.

### Backpack

Controls the visibility of the built-in Backpack button.

`true` shows the button. `false` hides it.

**Type:** Boolean.

### Layer-N (layer name)

A layer of this UI. The properties and commands of a layer (Is active, Alpha, Generate UI)
are documented on the [Layer page](#/api/layer).

**Note:** The layer name itself is unscriptable.

## Commands

| Command | Parameters | Description |
| --- | --- | --- |
| Broadcast | Not recorded | Sends a broadcast signal. |

Full Commands Reference

### Broadcast

Sends a broadcast signal.

The command was found during direct research. Its parameters and detailed behavior were not
recorded.

See also: [Broadcast](#/api/script).

**Note:** Show Toast is not available from UI Base. See the
[Player.UI](#/api/player/ui/show-toast) section.

**Note:** Layer commands such as Layer.Generate UI are documented on the
[Layer page](#/api/layer).

## Events

| Event | Description | Parameters |
| --- | --- | --- |
| When tapped | Triggered when a touch is pressed and released quickly. | Current position (Vector2) |
| When Pressed for a while | Triggered when a touch is held for a while. | Current position (Vector2) |
| When touch move | Triggered repeatedly while the touch moves. | Current position, last offset, origin offset (Vector2) |
| When pressed | Triggered when the player begins touching the screen. | Current position (Vector2) |
| When released | Triggered when the player releases the touch. | Current position (Vector2) |
| When UI activated | Triggered when the UI becomes the player's current UI. | Not confirmed |
| When broadcast is received | Triggered when the UI receives a broadcast. | Sender, parameters |

Full Events Reference

### When tapped

Triggered when the player presses and releases the touch quickly.

**Observed behavior:** pressing, dragging, and then releasing does not trigger this event.

**Reported (official docs):** a tap is a touch of less than 0.2 seconds with no movement.
Different fingers trigger the event separately. Reported

**Parameter:** Current position (Vector2).

### When Pressed for a while

Triggered when the player holds a touch for a while.

**Observed behavior:** the returned position is the position where the long-press event
triggers, not the initial touch position.

**Reported (official docs):** the touch must stay at a single point for about 1 second.
Different fingers trigger the event separately. Reported

**Parameter:** Current position (Vector2).

### When touch move

Triggered repeatedly while the player moves a touch across the screen.

It returns three Vector2 values:

- **Current position:** touch position recorded for that event frame.
- **Last offset:** last movement offset.
- **Origin offset:** offset from the original touch position.

**Observed limitation:** the supplied current position is based on the touch position
recorded for that frame, not necessarily the cursor or touch position at the exact moment it
is
read. Some intermediate positions may be missed.

**Reported (official docs):** only the first touch is supported. When there are several
touch
points, no other touch triggers this event. Official

### When pressed

Triggered immediately when the player begins touching the screen. Unlike **When tapped**,
it
does not wait for the touch to be released.

**Reported (official docs):** different touch points trigger the event separately.
Official

**Parameter:** Current position (Vector2).

### When released

Triggered when the player releases the touch from the screen.

**Reported (official docs):** different touch points trigger the event separately.
Official

**Parameter:** Current position (Vector2) at the time of release.

**Observed behavior:** When tapped and When released run on the same tick. This was tested
many times.

### When UI activated

Triggered when the UI becomes the player's current UI.

**Reported (official docs):** it triggers in two ways: through the **Change UI**
command,
or when the player enters the world. Official

**Parameters:** Not confirmed. UniGuideHub lists an Object sender, while the official
documentation lists no parameter.

**Observed behavior:** input events of the UI Base, such as When tapped, can run before
When UI activated
has triggered. Do not rely on When UI activated to prepare values that input events use.
Partial

### When Broadcast is received

Triggered when the UI receives a broadcast.

**Parameters:** Sender, parameters.

See also: [Broadcast](#/api/script).

## Community Reports

**Show Toast discrepancy:** external references list Show Toast under UI Base, while direct
testing in UNI version 2.54.2 found it under
[Player.UI](#/api/player/ui/show-toast) and not directly accessible from UI Base.

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   December 19, 2026

Contributors
:   ShinSekai & Community

Tested on

Environment
:   Android emulator; BlueStacks for keyboard-input observation

**See also**

Related
:   [Layer](#/api/layer),
    [Script](#/api/script),
    [Commands](#/api/commands),
    [Expression](#/api/expression),
    [Variables](#/api/variables)

Other guides
:   [UniGuideHub](https://uniguidehub.com/docs) ,
    [Official UI Base Documentation](https://uniguidebook.notion.site/UI-Base-137ac57941ac8012a92ee2f6b3dcc585)

---

## UI Layer

# UI Layer

Page: partly tested

A UI Layer fixes the stacking order of the objects in a UI. Components on a higher layer cover
the ones below it. Every layer belongs to a [UI Base](#/api/ui-base).

## How to Access

Select the layer from the UI Base, where it is listed as **Layer-N (layer name)**, for example
`Layer 1`.

## Properties

| Property | Type | Description |
| --- | --- | --- |
| Lname | Not accessible | The name of the layer. Unscriptable. |
| Is active | Boolean | Enables or disables the layer. |
| Alpha | Number | Controls the transparency of UI objects inside the layer. |

### Layer name

**Note:** The layer name is shown as a property but it cannot be accessed through scripts.

### Is active

Enables or disables the selected UI layer.

- `true`: the layer is visible.
- `false`: the layer is hidden, and input on UI objects inside that layer is not
  counted.

**Type:** Boolean.

### Alpha

Controls the transparency of UI objects inside the selected layer.

**Type:** Number.

**Observed behavior:** UI objects such as UI Button can still receive click input and trigger
their events when the layer Alpha is set to 0.

## Commands

### Generate UI

Generates a UI Group on the layer.

**Parameters:** UI Group, Position.

**Return value:** The generated UI Group.

## Layer Generation Behavior

**Observed behavior:** UI objects inside the generated UI Group can still receive input. A UI
Button inside the generated group can trigger its event, and scripts inside the group can continue
running.

The observed test confirms this behavior for the tested UI Button and script. It does not establish
the behavior of every UI object type.

## Reported by other references

- One UI supports up to 50 layers. Reported
- In the editor, layers can be edited, locked or hidden independently.
  Reported
- A UI Group bundles several elements into one unit and can be published as a template.
  Reported

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   December 19, 2026

Contributors
:   ShinSekai & Community

Tested on

Environment
:   Android emulator

**See also**

Related
:   [UI Base](#/api/ui-base), [UI System](#/api/ui-system)

Other guides
:   [UniGuideHub](https://uniguidehub.com/docs)
    Reported

---

## Player

# Player

Page: partial

## Introduction

The **Player** block (also reachable as **Current Player** inside UI scripts) gives access to a
player's
data and actions.

A Player value is usually received as the **return value of an event**, for example when a UI
button is
clicked. The Current Player block can only be used from scripts in a UI.

## Hierarchy

A Player value branches into groups. Click a group to open it, and click a name to jump to its
description.

- Player
  - Player the player itself
    - Properties
      - [Controlled
        Character](#/api/player/controlled-character)
      - [Player Name](#/api/player/player-name)
      - [Is Show Name](#/api/player/is-show-name)
      - [ID](#/api/player/id)
      - [Profile Photo](#/api/player/profile-photo)
    - Commands
      - [Play Audio](#/api/player/play-audio)
      - [Stop Audio](#/api/player/stop-audio)
      - [Show
        Conversation](#/api/player/show-conversation)
      - [Create Avatar](#/api/player/create-avatar)
      - [Update Player
        Info](#/api/player/update-player-info)
      - [Mobile
        Phone Vibration](#/api/player/mobile-phone-vibration)
      - [Switch
        Character](#/api/player/switch-character)
  - Inventory [open
    page](#/api/player/inventory)
    - Properties
      - [Capacity](#/api/player/inventory/capacity)
      - [All
        Backpack Item](#/api/player/inventory/all-backpack-item)
      - [Used
        Capacity](#/api/player/inventory/used-capacity)
      - [Currently
        Holding](#/api/player/inventory/currently-holding)
    - Commands
      - [Add item](#/api/player/inventory/commands)
      - [Remove
        item](#/api/player/inventory/commands)
      - [Remove current
        prop](#/api/player/inventory/commands)
      - [Drop current
        prop](#/api/player/inventory/commands)
      - [Remove all
        items](#/api/player/inventory/commands)
  - UI [open page](#/api/player/ui)
    - Properties
      - [Current UI](#/api/player/ui/current-ui)
      - [Controller
        UI](#/api/player/ui/controller-ui)
      - [Character
        UI](#/api/player/ui/character-ui)
        - [Joystick](#/api/player/ui/character-ui/joystick)
        - [Jump
          button](#/api/player/ui/character-ui/jump-button)
        - [Tool
          bar](#/api/player/ui/character-ui/tool-bar)
      - [UI-N / UI name](#/api/player/ui/named-ui)
    - Commands
      - [Change UI](#/api/player/ui/change-ui)
      - [Show Toast](#/api/player/ui/show-toast)
  - Player Variables[open page](#/api/variables/playervariable)
  - Player Camera
    - Properties

      Camera [open
      page](#/api/camera)

      Properties- [Preset](#/api/camera/preset)
      - [Target](#/api/camera/target)
      - [FOV](#/api/camera/fov)
      - [Distance](#/api/camera/distance)
      - [Vertical
        Axis](#/api/camera/vertical-axis)
      - [Horizontal
        Axis](#/api/camera/horizontal-axis)
      - [Screen
        center Y](#/api/camera/screen-center)
      - [Offset](#/api/camera/offset)
      - [Can Zoom](#/api/camera/can-zoom)
      - [Can Rotate
        V](#/api/camera/can-rotate)
      - [Can Rotate
        H](#/api/camera/can-rotate)
      - [Collision
        Detect](#/api/camera/collision-detect)

**Note:** The group named Player sits inside the Player value, so its properties and commands are
found
under **Player > Player**. The properties and commands below on this page belong to that
group.

## Properties

### Controlled Character

The player's character. It cannot be changed or set.

**Type:** Character

### Player Name

The player's name.

**Type:** String

### Is Show Name

Shows or hides the player's name display above their character. It can be changed with
`Set`.

**Type / Parameters:** Boolean

### ID

The player's ID. It is unique, so every player has a different one.

**Type:** String

**Example:** `WTHVMJD`

### Profile Photo

The player's profile photo in Uni.

**Type:** Image

## Commands

### Play Audio

Plays an audio on the player.

**Parameters:** Audio, Volume (range 0 - 100)

Unverified Not tested whether the sound is heard only by that
player
(local) or also by other players near them.

### Stop Audio

Stops the audio that was played earlier.

**Parameters:** None

### Show Conversation

Shows a dialog to the player using a Dialogue script.

**Parameters:** Dialogue (Dialogue script)

### Create Avatar

Creates a 1:1 copy of the player's character, with the same animations.

**Parameters:** Vector3   **Return Value:** Character

Unverified How a character script behaves on a character
cloned from a
player is not tested yet.

### Update Player Info

Unverified Purpose not confirmed. It may be related to
updating Player
Variables.

### Mobile Phone Vibration

Vibrates the player's phone.

**Parameters:** Enum Shake (Light / Heavy), Enum Mode (Brief / Long)

Unverified Tested on an emulator, where no vibration could be
felt, so
the real effect on a physical device is not confirmed.

### Switch Character

Changes the player's character.

**Parameters:** Character

## Dialogue Script

A Dialogue script is different from a normal script. It only offers these blocks:

Written representation:

`Display a dialog by (string) with the content:(string)`

`When choose choice (string)`

`Run script(script)`

- **Display a dialog:** shows a line of dialog.
- **When choose choice:** runs when the player picks that choice. You can keep adding more
  choices.
- **Run script:** looks similar to *Execute Script* from the System command, but it
  **cannot be used**.

**Note:** You can still use normal script blocks inside a Dialogue script, but only by copy and
paste:
copy one or more blocks and paste them into the Dialogue script.

**Important**

Some pasted blocks may not work, for example trying to display another dialog from inside.

### Execution flow

Unlike a normal script, a Dialogue script advances based on player input.

**Example:**

`Display a dialog by (You) with the content:(hello)` runs when the dialog starts. It
continues to the
next block after the player taps.

`Display a dialog by (You) with the content:(world)` runs only after the player taps the
previous
one, then continues after the next tap.

`When choose choice` behaves the same way. This waiting behavior applies only to
*Display a dialog* and *When choose choice*, not to other blocks.

Status
:   Partial

Uni version
:   Not recorded

Last verified
:   Not recorded

Contributors
:   ShinSekai & Community

## Related sections

- [UI](#/api/player/ui): the UI of the current player (accessed as
  `Player.UI`).
- [Inventory](#/api/player/inventory): the props the player carries.

---

## Inventory

# Inventory

Page: partial

The inventory holds the props a player carries. It is accessed through
`(player).Inventory`.
Props do not stack.

## Properties

| Property | Type | Access |
| --- | --- | --- |
| Capacity | Number | Readable and changeable |
| All Backpack Item | Array | Readable and changeable |
| Used Capacity | Number | Read only |
| Currently Holding | Null or Prop | Read only |

### Capacity

The number of props the inventory can hold.

- **Default:** 50 (observed).
- If the capacity is lowered below the number of props already held, the props stay.
- If the inventory is full (used capacity equal to or above the capacity), new props are not
  added.

### All Backpack Item

An array of the props in the backpack. To change an item, use the chained properties block:

`((player).Inventory.all backpack item).N-th (number) item change to (prop)`

The index starts at **1**, not 0. Uni uses this indexing consistently for strings, arrays and the
inventory.

What happens when N is outside the number of items was not tested.
Unverified

### Used Capacity

The capacity that is used by props. Read only.

### Currently Holding

The prop the player is holding right now. It is **null** if the player holds nothing. Read only.

## Commands

| Command | Parameters | Behavior |
| --- | --- | --- |
| Add item | Prop, Number (quantity) | Adds the prop the given number of times. If there is not enough space, only part of it is added. |
| Remove item | Prop, Number (quantity) | Removes the given number of that prop. If the prop is not in the inventory, nothing happens. |
| Remove current prop | Number (quantity) | Removes the prop the player is holding. If nothing is held, nothing is removed. If the quantity is higher than the amount of the same prop, only the existing ones are removed. |
| Drop current prop | Number (quantity) | Drops the held prop in front of the character. If nothing is held, nothing is dropped. If the quantity is higher than the amount of the same prop, only the existing ones are dropped. |
| Remove all items | None | Removes all props from the backpack. |

**Note:** Whether a dropped prop can be picked up again depends on the prop's **Pickable**
property.

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   December 25,2026

Contributors
:   ShinSekai & Community

**See also**

Related
:   [Player](#/api/player), [Prop](#/api/prop)

Other guides
:   Not specified

---

## UI

# UI

Page: partial

UI gives access to the UI instances and UI controls of the current player. Uni accesses it as
`Player.UI`, so this section follows the name UI. Property and command names are written
without the prefix. For the UI Base object itself, see [UI Base](#/api/ui-base).

## Properties

### Current UI

Returns the UI Base of the player's current UI.

It behaves like the **self** block in UI Base events. Its available parameters depend on the
properties
of the selected UI Base.

Current UI only branches to the properties and commands of the UI Base.

### Controller UI

Shows or hides the Controller UI, which includes the built-in joystick, Jump button and toolbar.

**Type:** Boolean.

When these controls are hidden, they also stop working.

### Character UI

Provides access to the following Boolean properties:

#### Joystick

Shows or hides the joystick.

#### Jump button

Shows or hides the Jump button.

#### Tool bar

Shows or hides the built-in toolbar.

When these controls are hidden, they also stop working.

### Controller UI Input Behavior

Hiding the Controller UI or the Character UI controls removes the matching on-screen controls.

**Observed behavior in BlueStacks:** WASD and Space keyboard input continued to be received and
processed normally, even when the Controller UI was hidden through the Controller UI or Character UI
properties.

This observation applies to the tested emulator environment.

### UI-N / UI name

Provides access to the UI Base instances that belong to the current player.

It only branches to the properties and commands of the UI Base.

## Commands

### Change UI

Changes the player's UI to the target UI.

**Parameters:** Target UI. It can be **None**, **Default**, or a UI chosen through
**UI-N / UI name**.

The **When UI activated** event of the new UI can be triggered through this command.
Reported

For what None and Default contain, see the built-in UIs on the [UI
System](#/api/ui-system)
page.

### Show Toast

Shows a text for a short time.

**Parameters:** String.

**Observed behavior:** the text stays for about 2 to 3 seconds (estimated with a stopwatch).

Show Toast cannot be accessed from UI Base. Direct testing found it only under this section.

The official documentation lists a second parameter, duration. It was not found in direct research.
Reported

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   December 25,2026

Contributors
:   ShinSekai & Community

Tested on

Environment
:   Android emulator; BlueStacks for keyboard-input observation

**See also**

Related
:   [Player](#/api/player), [UI Base](#/api/ui-base),
    [UI System](#/api/ui-system), [Layer](#/api/layer)

Other guides
:   Not specified

---

## UI Button

# UI Button

Page: partly tested

UI Button is an interactive UI object. It receives press, release and click input from the player
and
can trigger scripts.

## Properties

| Property | Type | Description |
| --- | --- | --- |
| Is Active | Boolean | Enables or disables the button. |
| Interactable | Boolean | Controls whether the button can receive the When clicked event. |
| Click Penetrate | Boolean | Controls whether other input receivers behind the button still receive the input. |
| Rect Position | Vector2 | Position of the button. |
| Rect Rotation | Number | Rotation of the button. |
| Rect Size | Vector2 | Original size of the button. |
| Rect Scale | Vector2 | Size multiplier of the button. |
| Image | Image | Background image of the button. |
| Image Color | Enum Color | Color of the button image. |
| Disabled Color | Enum Color | Color shown when Interactable is false. |
| Text | String | Text of the button. |
| Font | Enum Font | Font of the button text. |
| Font Style | Enum Font Style | Font style of the button text. |
| Font Size | Number | Size of the button text. |
| Font Color | Enum Color | Color of the button text. |
| Outline Color | Enum Color | Color of the text outline. |
| Outline Thickness | Number | Thickness of the text outline. |
| Object Variable / Object Variable-N | Relative | Object variables of the button. See [Object Variable](#/api/variables/objectvariable). |

Full Properties Reference

### Is Active

Enables or disables the button.

`false`: the button is not visible and cannot receive events.

**Type:** Boolean.

### Interactable

Controls whether the button can receive the **When clicked** event.

**Observed behavior:** when Interactable is `false`, other events such as
**When Pressed** and **When released** can still run.

The button uses **Disabled Color** while Interactable is `false`.

**Type:** Boolean.

### Click Penetrate

Controls whether the UI Base and other UI behind the button still receive input when the
player
presses the button.

**Observed behavior:** with Click Penetrate set to `true`:

- The UI Base can receive input while the player presses the UI Button.
- If another UI Button is behind it, that button can also receive the input.
- If a 3D UI is behind it, such as a UI Button on an Interactable component, that button
  can still receive the input.

With Click Penetrate set to `false`, the UI Base does not receive input when the
player presses the UI Button.

**Type:** Boolean.

### Rect Position

Position of the button.

**Type:** Vector2.

**Note:** "Rect" is part of the property name shown in Uni.

### Rect Rotation

Rotation of the button.

**Type:** Number.

**Observed behavior:** decimal values are accepted in scripts, but the value is rounded at
runtime, like the rounding on a Number property.

### Rect Size

Original size of the button.

**Type:** Vector2.

### Rect Scale

Size multiplier of the button.

- **X:** multiplier of the button width.
- **Y:** multiplier of the button height.

**Type:** Vector2.

### Image

Background image of the button.

**Type:** Image.

### Image Color

Color of the button image.

**Type:** Enum Color.

### Disabled Color

Color shown when the **Interactable** property is `false`.

**Type:** Enum Color.

### Text

Text of the button.

**Type:** String.

### Font

Font of the button text.

**Type:** Enum Font.

**Available fonts:** Normal, Cartoon, Pixel, Horrible, Art, Cyber, Stereo, Magic.

### Font Style

Font style of the button text.

**Type:** Enum Font Style.

**Available styles:** Normal, Bold, Italic, Underline.

### Font Size

Size of the button text.

**Type:** Number.

**Observed behavior:** decimal values are accepted in scripts, but the value is rounded at
runtime, like the rounding on a Number property.

### Font Color

Color of the button text.

**Type:** Enum Color.

### Outline Color

Color of the outline of the button text.

**Type:** Enum Color.

### Outline Thickness

Thickness of the outline of the button text.

**Type:** Number.

### Object Variable / Object Variable-N

Object variables that belong to the button.

**Type:** Relative.

See [Object Variable](#/api/variables/objectvariable).

### Unscriptable properties

These properties appear in the editor but cannot be accessed through scripts.

- Alignment
- Wrapping
- Overflow

## Commands

| Command | Parameters | Description |
| --- | --- | --- |
| Send Broadcast | Same as the standard command | Sends a broadcast signal. |

### Send Broadcast

Works the same as the standard Send Broadcast command. See [Broadcast](#/api/script).

## Events

| Event | Description | Parameters |
| --- | --- | --- |
| When clicked | Triggered when the player finishes clicking the button. | Player |
| When Pressed | Triggered when the player touches or presses the button. | Player |
| When released | Triggered when the press input ends or the touch leaves the button. | Player |
| When broadcast is received | Triggered when the button receives a broadcast. | Sender, parameters |

Full Events Reference

### When clicked

Triggered when the player finishes clicking the button.

**Parameters:Player**

- It triggers together with **When released**, when the touch is still inside the
  button.
- It has no maximum time limit. Unlike the tap event of the
  [UI Base](#/api/ui-base), the press does not need to be instant.
- It does not run while **Interactable** is `false`.

### When Pressed

**Parameters:Player**

Triggered when the player touches or presses the button.

### When released

**Parameters:Player**

Triggered when the press input ends.

- It also triggers when the touch leaves the button.
- It triggers together with **When clicked** if the touch is still inside the button.

### Event timing

**Observed behavior:** when the button is pressed and released instantly, the gap between
**When Pressed** and **When clicked** or **When released** is only about 1 to 2
ticks of the
frame rate. The gap can differ by device ,frame rate and how long you pressed.

**When released** and **When clicked** were always found on the same tick. This was
tested
many times, measured by frame rate tick.

### When broadcast is received

Triggered when the button receives a broadcast. It works the same as the event in
[UI Base](#/api/ui-base). See [Broadcast](#/api/script).

## Community Reports

**Outline discrepancy:** the official documentation lists Outline Color and Outline Thickness
as
coming soon, while direct testing in UNI version 2.54.2 found both available as properties.

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   December 22,2026

Contributors
:   ShinSekai & Community

Tested on

Environment
:   Android emulator

**See also**

Related
:   [UI Base](#/api/ui-base),
    [Layer](#/api/layer),
    [Script](#/api/script),
    [Variables](#/api/variables)
    [Player](#/api/player)

Other guides
:   [Official UI button Documentation](https://uniguidebook.notion.site/UI-Button-134ac57941ac80169557e196af3ea7d0)

---

## UI Score Rank

# UI Score Rank

Page: partly tested

UI Score Rank displays ranking information as a leaderboard on a custom UI. The world creator
chooses
what is ranked in the editor, and it works without scripts. The official documentation describes it
as
having the same function as the leaderboard component in the scene.
Reported

**Ranking source (editor setting):** a race track, or a Player Variable chosen by the world
creator.
Reported

**Scope of the data:** Not confirmed. It is not known whether the ranking shows only players in
the
current server or data across all servers. Unverified

## Scriptable Properties

| Property | Type | Description |
| --- | --- | --- |
| Is Active | Boolean | Enables or disables the UI Score Rank. |
| Click Penetrate | Boolean | Controls whether other input receivers behind it still receive the input. |
| Position | Vector2 | Position of the UI Score Rank. |
| Rotation | Number | Rotation of the UI Score Rank. |
| Scale | Vector2 | Size multiplier. |
| Size | Vector2 | Original size. |
| Title | String | Title text of the ranking. |
| Font | Enum Font | Font of the title. |
| Font Style | Enum Font Style | Font style of the title. |
| Font Size | Number | Size of the title text. |
| Color | Enum Color | Color shown in the script menu. Likely the text color, not confirmed. |
| Outline Color | Enum Color | Color of the text outline. |
| Outline Thickness | Number | Thickness of the text outline. |
| Image Color | Enum Color | Color of the background image. |

**Note:** Position, Scale and Size show a dropdown arrow in the script menu. Types are taken from
the
official documentation and the same property on UI Button, and were not tested separately here.
Unverified

Full Properties Reference

### Is Active

Enables or disables the UI Score Rank.

**Type:** Boolean.

### Click Penetrate

When enabled, touching the UI can also trigger other UI behind it. See
[UI Button](#/api/ui-button/click-penetrate) for the observed behavior.

**Type:** Boolean.

### Position

Position of the UI Score Rank on the screen.

**Type:** Vector2.

### Rotation

Rotation of the UI Score Rank.

**Type:** Number.

### Scale

Size multiplier of the UI Score Rank.

**Type:** Vector2.

### Size

Original size of the UI Score Rank.

**Type:** Vector2.

### Title

Title text of the ranking.

**Type:** String.

### Font

Font of the title.

**Type:** Enum Font.

### Font Style

Font style of the title.

**Type:** Enum Font Style.

### Font Size

Size of the title text.

**Type:** Number.

### Color

Color property shown in the script menu, listed after Font Size. It is likely the text color,
but this is not confirmed.

**Type:** Enum Color.

### Outline Color

Color of the text outline.

**Type:** Enum Color.

### Outline Thickness

Thickness of the text outline.

**Type:** Number.

### Image Color

Color of the background image.

**Type:** Enum Color.

### Unscriptable properties

These properties exist in the editor but cannot be accessed through scripts.

- Image
- Alignment, Horizontal Align, Vertical Align
- Wrapping, Overflow
- 9-Slice, Border Scale
- Data Source, Race Track ID, Coin Data, Variable, Sorting Rules, Refresh

## Commands

None. Reported

## Events

| Event | Description | Parameters |
| --- | --- | --- |
| When broadcast is received | Triggered when the UI Score Rank receives a broadcast. | Not confirmed |

### When broadcast is received

The only event available for UI Score Rank. See [Broadcast](#/api/script).

## Community Reports

**Event discrepancy:** the official documentation lists On Click, On Press and On Release for
UI Score Rank, while direct testing in UNI version 2.54.2 found only When broadcast is received.

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   December 24, 2026

Contributors
:   ShinSekai & Community

Tested on

Environment
:   Android emulator

**See also**

Related
:   [UI Button](#/api/ui-button), [UI Base](#/api/ui-base),
    [Variables](#/api/variables)

Other guides
:   Not specified

---

## Page not found

# Page not found

This address does not match any page. [Go to the introduction](#/guide/introduction).

Status
:   Partial

Uni version
:   2.54.2

Last verified
:   Not recorded

Contributors
:   ShinSekai, Community

Tested on

Environment
:   Android emulator

**See also**

Related
:   Not specified

Other guides
:   [UniGuideHub · World Events](https://uniguidehub.com/docs/events)

---

## Appendix: Change Log

# Changelog

# Update 0.9.1 09/11/2026

### Update log:

1.Script Section

\*Added Script Availability info

\*Added event Availability info

\*Added Broadcast Availability info

\*Added Broadcast Parameters Availability info

2.Other update

\*fix some bug

\*fix Some Documentation

\*Added Close button in FAQ panel

# Update 0.9 08/11/2026

### Update log:

1.Interaction Components:

\* Added Trigger Component documentation

\* Added Detectable Component documentation

\* Added Trigger behavior, detection modes, and properties

\* Added Trigger Event documentation

\* Added Trigger Requirements reference for Group Objects and Characters

\* Added Trigger Transform Behavior documentation

\* Added Trigger Editor Behavior documentation

\* Added information about Collision and Detectable requirements

2.Variables section improvements:

\* Added Variable Availability documentation for different editor and runtime contexts

\* Added additional notes about Player parameter type restrictions

\* Improved Global Variable behavior documentation

3.Script section improvements:

\* Added additional Broadcast documentation

\* Added Broadcast parameter behavior information

\* Added Known Issue about Broadcast saving behavior in Model Editor

4.Commands section improvements:

\* Added additional Written Script Code representations

\* Added information about Create Model references requiring manual updates after model changes

\* Improved Tween documentation with real-time property update behavior

5.Expression section improvements:

\* Expanded Audio documentation

\* Improved Sky documentation

\* Expanded Lighting property documentation

\* Improved View & Filter documentation

\* Improved Floor property documentation

\* Added additional parameter type information and property notes

6.Group section improvements:

\* Improved Group tag command descriptions

7.Introduction section:

\* Added "ShinSekai Personality" Easter Egg

# Update 0.8.2 24/10/2026

### Update log:

1.Variables section improvements:

\* Added Parameters Type documentation

\* Added Parameters Type reference image

\* Added additional Parameters Types

\* Added shortcuts to existing documentation for supported Parameters Types

\* Added Note about changing variable value types through script

\* Added Enum value storage information and observed limitations

\* Added information that Object values can store UI Objects

\* Added Note about Player Variable using Player as its Parameters Type

\* Improved Player Variable documentation for Cloud Variables

\* Added Local Variable documentation

2.Commands section improvements:

\* Added Written Script Code representation for command blocks

\* Added shortcut from Create New to Local Variable documentation

\* Added shortcut to Array documentation

\* Improved Execute documentation with return value information and example

\* Improved Tween documentation with duration and stopping behavior information

3.Script section improvements:

\* Added "What is Event?" documentation

\* Added script execution flow

\* Added information that scripts must be triggered by an Event

\* Added information about Events that can provide or return values

\* Added Event-like behavior documentation using Keep Loop Until and Wait Until Receive Broadcast

\* Added Thread-like behavior documentation based on observed behavior

4.Number section:

\* Added Tan workaround using Sin and Cos

\* Added shortcut to Tan documentation

5.Introduction section:

\* Added Donation section

\* Added information about Written Script Code being a reference to UNI Script Blocks, not valid
UNI syntax

6.Expression section

\* Added array shortcut in all player documentation

# Update 0.8.1 11/10/2026

### Update log:

1.Added documentation for Group Events:

\* When Object is Created

\* When Destroyed

\* When Broadcast Recieven

2.Improved the Broadcast documentation, including Parameters and Sender

3.Added an FAQ explaining the difference between Properties and Variables

4.Clarified the purpose and sources of FAQ entries

5.Improved UI styling for better readability.

# Update 0.8 04/10/2026

### Update log:

1.BasePart / Group section (New):

\* Position

\* World Position

\* Rotation

\* World Rotation

\* Scale

\* Forward

\* Right

\* Up

\* Color

\* Texture

\* Enable Collision

\* Collide With Camera

\* Is Active

2.BasePart / Group commands:

\* Destroy Self

\* Send Broadcast

\* Add Tag

\* Remove Tag

\* Has Tag

3.BasePart / Group documentation improvements:

\* Added Parameters information for properties

\* Added Use Case for Forward, Right, and Up

\* Added Known Issue for Rotation

\* Added Note for non-scriptable properties

\* Non-scriptable properties: Tint Mode, Tiling Mode, Tiling Value

4.FAQ section:

\* Added FAQ about the documentation website

\* Added information about the website creator

\* Added information about question submission

\* Added information about supported question types

5.Number section:

\* Added Note that Mathematical Operation can also be used to modify Vector values

6.Set block:

\* Added information about "Add (+)" and "Reduce (-)"

\* "Change To" can be changed to "Add" or "Reduce" when the value is a Number/Vector

# Update 0.7 13/09/2026

### Update log:

Added Change log for update information

# Update 0.6.3 11/09/2026

### Update log:

Fix Some Bugs in Mobile UI

# Update 0.6 11/09/2026

Added Mobile UI

# Update 0.5 10/09/2026

### Update log:

1.Vector section (New):

\* Properties X/Y/Z

\* Length

\* Normalize

\* Angle between vector

2.Array section - Heading restructure

3.Dropdown button for expression section

---

## Appendix: FAQ

# FAQ

[Submit Question](https://docs.google.com/forms/d/e/1FAIpQLSdLKszvWqgNnUTsSPv1CTzEkWrquzGfzLl13WRWnuc0Zld8yQ/viewform?usp=header)

This is an unofficial UNI Scripting Documentation website
created to help the community learn UNI scripting more easily.

This website was created and is maintained by ShinSekai.

No. This is an unofficial community-made documentation website.
It is not affiliated with or maintained by the official UNI team.

The purpose of this website is to provide easier access to
information about UNI scripting, including scriptable properties,
commands, events, and other scripting-related features.

No. The documentation is based on testing, personal experience,
and information available from the UNI scripting system.
Some information may be incomplete, inaccurate, or outdated.

Yes. Use the **Submit Question** button at the top of this FAQ
to send a question related to UNI scripting or this documentation
website.

You can submit questions about the UNI scripting API,
documentation, properties, commands, events, or other
scripting-related information.

The FAQ is intended for questions about the UNI scripting API
and documentation. Requests asking how to create a specific
feature are not intended for this FAQ.

No. Providing your name is optional. You may submit a question
anonymously.

A **Property** is an attribute associated with an **object** or **system**,
while a **Variable** is used to store a value within a specific scope or context.
Properties are associated with the object or system they belong to, while variables can
store values independently of an object's properties.

For example, setting a variable named Health to 100 does not automatically change a
character's Health property.
The variable and the property are separate unless they are explicitly connected through
a script or another mechanism.

In UNI,**Player Variables** and **Object Variables** are tied to a specific player
or object context, but they are still variables rather than ordinary object properties.

Submitted by: **kecapbakar11**

Use the **All Player** block, which returns an array containing all players in the
same server/world,
then retrieve a random player from that array using the **1 Randomly** property.

**Written Script Code:**

```
create new([player]) = ((all player).1 randomly)
```

Since it selects 1 player randomly from the active players in the server, each player
has an equal chance
of being chosen based on the current player count.

# About FAQ

Not all entries in this FAQ come from questions submitted through the feedback form.
Some are based on questions or discussions **ShinSekai** encounter directly in the
community,
while others are added proactively to address common misunderstandings,
clarify misleading information or miscommunication, a
nd explain parts of this documentation that may be unclear.

This FAQ serves not only to answer questions, but also to clarify concepts and provide
additional context where needed.

---
