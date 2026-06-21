/* Physics Study Guide — quiz question bank.
   Auto-generated from questions.json. Loaded as a <script> so the quiz
   works directly from file:// (no fetch / CORS needed). */
window.QUIZ_QUESTIONS = [
 {
  "id": "f-001",
  "cat": "foundations",
  "topic": "Scientific method",
  "diff": "easy",
  "t": "What sets a scientific theory apart, according to the notes?",
  "o": [
   "It has so far never once been contradicted by anyone",
   "It relies on suitably advanced and rigorous mathematics",
   "It is endorsed by a respected, well-known physicist",
   "It can in principle be proven wrong by an experiment"
  ],
  "a": 3,
  "e": "Science is defined by falsification: a theory must make a prediction an experiment could, in principle, refute."
 },
 {
  "id": "f-002",
  "cat": "foundations",
  "topic": "Quantities & units",
  "diff": "easy",
  "t": "A physical quantity always consists of which two parts?",
  "o": [
   "A direction together with a magnitude",
   "A numerical value together with its unit",
   "A governing formula and an associated constant",
   "A defining symbol and a written-out definition"
  ],
  "a": 1,
  "e": "Measuring means comparing to a reference scale, so every quantity has a value and a unit (e.g. 5 m)."
 },
 {
  "id": "f-003",
  "cat": "foundations",
  "topic": "Displacement vs distance",
  "diff": "medium",
  "t": "You walk 4 m east, then 4 m back west. Which pair of values is correct?",
  "o": [
   "Distance 0 m and displacement 8 m",
   "Distance 8 m and displacement 0 m",
   "Distance 4 m and displacement 4 m",
   "Distance 8 m and displacement 8 m"
  ],
  "a": 1,
  "e": "Distance is the path length (4 + 4 = 8 m); displacement is the net position change, which is zero since you end where you started."
 },
 {
  "id": "f-004",
  "cat": "foundations",
  "topic": "Displacement vs distance",
  "diff": "easy",
  "t": "Which statement about displacement and distance is correct?",
  "o": [
   "They have equal magnitude in every situation",
   "Displacement carries a sign while distance does not",
   "Both are always non-negative scalar quantities",
   "Distance may be negative but displacement may not"
  ],
  "a": 1,
  "e": "Displacement Δx = x_f − x_i has a direction (sign); distance d = |Δx| is a non-negative length. They match only for straight-line motion."
 },
 {
  "id": "f-005",
  "cat": "foundations",
  "topic": "Velocity",
  "diff": "medium",
  "t": "On a position–time graph, the instantaneous velocity at a point equals:",
  "o": [
   "The area beneath the curve up to that point",
   "The mean height across the whole graph",
   "The slope of the tangent at that point",
   "The height of the curve at that point"
  ],
  "a": 2,
  "e": "v = dx/dt is the slope of the tangent to x(t); the average velocity is the slope of a secant between two points."
 },
 {
  "id": "f-006",
  "cat": "foundations",
  "topic": "Speed vs velocity",
  "diff": "easy",
  "t": "How do speed and velocity differ from one another?",
  "o": [
   "Speed carries a direction, but velocity never does",
   "Velocity is just |speed| and so is never negative",
   "Speed is the magnitude of velocity, with no direction",
   "They are exactly identical in every possible situation"
  ],
  "a": 2,
  "e": "Speed S = |v| is a non-negative scalar; velocity also carries a direction and can be negative."
 },
 {
  "id": "f-007",
  "cat": "foundations",
  "topic": "Acceleration",
  "diff": "medium",
  "t": "A car drives around a bend at a steady 50 km/h. Is it accelerating?",
  "o": [
   "No, because the magnitude of its speed stays constant",
   "Yes, because its direction (so its velocity) changes",
   "Only if it also happens to be steadily speeding up",
   "No, since acceleration strictly requires a speed change"
  ],
  "a": 1,
  "e": "Acceleration is the rate of change of velocity, a vector. Changing direction changes velocity even at constant speed, so it accelerates."
 },
 {
  "id": "f-008",
  "cat": "foundations",
  "topic": "Calculus of motion",
  "diff": "medium",
  "t": "Acceleration is related to position by which of these?",
  "o": [
   "The first derivative of position with respect to time",
   "The time-integral of velocity taken over the motion",
   "Position divided by the elapsed time squared",
   "The second derivative of position with respect to time"
  ],
  "a": 3,
  "e": "a = dv/dt = d²x/dt²: velocity is the first derivative of position, acceleration the second."
 },
 {
  "id": "f-009",
  "cat": "foundations",
  "topic": "Constant acceleration",
  "diff": "medium",
  "t": "Under constant acceleration, the position–time graph takes what shape?",
  "o": [
   "A rising exponential curve",
   "A parabola (quadratic curve)",
   "A flat horizontal straight line",
   "A sloped straight line of fixed gradient"
  ],
  "a": 1,
  "e": "x(t) = ½a₀t² + v₀t + x₀ is quadratic, so the graph is a parabola; its derivative (velocity) is the straight line."
 },
 {
  "id": "f-010",
  "cat": "foundations",
  "topic": "Constant velocity",
  "diff": "easy",
  "t": "If the velocity is constant, what are the acceleration and the position graph?",
  "o": [
   "Steadily rising acceleration, with position curving up",
   "Zero acceleration, with position a flat horizontal line",
   "Zero acceleration, with position a sloped straight line",
   "Constant non-zero acceleration, with position a parabola"
  ],
  "a": 2,
  "e": "Constant v means a = 0, and x(t) = v₀t + x₀ is a straight line whose slope is v₀."
 },
 {
  "id": "f-011",
  "cat": "foundations",
  "topic": "3D motion",
  "diff": "hard",
  "t": "In 3D, when does distance travelled equal the magnitude of the displacement?",
  "o": [
   "Only for straight-line motion with no reversal",
   "Only when the moving object has constant speed",
   "Never — in three dimensions they always differ",
   "Always, since the two are defined to be equal"
  ],
  "a": 0,
  "e": "A curved route is longer than the straight-line displacement, so d ≠ |Δr⃗| in general; they match only for straight, non-reversing motion."
 },
 {
  "id": "f-012",
  "cat": "foundations",
  "topic": "3D motion",
  "diff": "easy",
  "t": "To get the velocity from a 3D position vector r⃗(t) = (x, y, z), you:",
  "o": [
   "Add the three position components all together",
   "Differentiate each component with respect to time",
   "Take the overall magnitude of the position vector",
   "Multiply each component by the total elapsed time"
  ],
  "a": 1,
  "e": "Velocity is found component-by-component: v⃗ = dr⃗/dt = (dx/dt, dy/dt, dz/dt)."
 },
 {
  "id": "dy-001",
  "cat": "dynamics",
  "topic": "Newton's 1st law",
  "diff": "easy",
  "t": "With no net force acting, Newton's first law says an object will:",
  "o": [
   "Travel around in a circle at constant speed",
   "Gradually slow down and come to a stop",
   "Keep moving straight at constant velocity",
   "Speed up at a steady, uniform rate, forever"
  ],
  "a": 2,
  "e": "The law of inertia: motion needs no cause, only a change of motion does. With zero net force, velocity stays constant (including zero)."
 },
 {
  "id": "dy-002",
  "cat": "dynamics",
  "topic": "Newton's 2nd law",
  "diff": "medium",
  "t": "Which is the most general statement of Newton's second law?",
  "o": [
   "F⃗ = dp⃗/dt, the rate of change of momentum",
   "F = ma, valid in absolutely every case",
   "F = mv, i.e. force is equal to momentum",
   "p = mv, i.e. momentum is mass times velocity"
  ],
  "a": 0,
  "e": "F⃗ = dp⃗/dt is the general law. F = ma is the special case for constant mass; it fails for systems like rockets that lose mass."
 },
 {
  "id": "dy-003",
  "cat": "dynamics",
  "topic": "Newton's 2nd law",
  "diff": "medium",
  "t": "F = ma follows from F = dp/dt only when mass is constant because then:",
  "o": [
   "The mass can be taken outside the time derivative",
   "The velocity of the object has to be zero",
   "The acceleration is guaranteed to be constant",
   "The total momentum of the object is zero"
  ],
  "a": 0,
  "e": "With m constant, d(mv⃗)/dt = m·dv⃗/dt = ma⃗. If m varies in time it cannot be pulled out of the derivative."
 },
 {
  "id": "dy-004",
  "cat": "dynamics",
  "topic": "Newton's 3rd law",
  "diff": "medium",
  "t": "A book rests on a table. The reaction to 'Earth pulls the book down' is:",
  "o": [
   "The book pulling upward on the Earth",
   "The table pushing upward on the book",
   "The floor pushing upward on the table",
   "The book pushing downward on the table"
  ],
  "a": 0,
  "e": "Action–reaction pairs act on different bodies and are the same type of force. The reaction to gravity on the book is the book's gravity on Earth."
 },
 {
  "id": "dy-005",
  "cat": "dynamics",
  "topic": "Units",
  "diff": "easy",
  "t": "One newton is equivalent to which combination of base units?",
  "o": [
   "kg·m/s²",
   "kg·m/s",
   "kg·m²/s²",
   "kg/s²"
  ],
  "a": 0,
  "e": "From F = ma, 1 N = 1 kg × 1 m/s² = 1 kg·m/s². (kg·m²/s² is the joule.)"
 },
 {
  "id": "dy-006",
  "cat": "dynamics",
  "topic": "Free fall",
  "diff": "medium",
  "t": "In a vacuum, why do a hammer and a feather fall side by side?",
  "o": [
   "Air resistance acts equally on each of them",
   "Gravity happens to pull harder on the feather",
   "The mass cancels, so both accelerate at g",
   "The two objects have exactly equal weight"
  ],
  "a": 2,
  "e": "Setting F_g = ma gives a = g independent of mass — the mass cancels. In a vacuum there is no drag to hold the feather back."
 },
 {
  "id": "dy-007",
  "cat": "dynamics",
  "topic": "Air resistance",
  "diff": "hard",
  "t": "With drag F = −cv, a constantly driven object reaches a terminal velocity of:",
  "o": [
   "F_α divided by c",
   "F_α multiplied by c",
   "c divided by F_α",
   "F_α divided by m"
  ],
  "a": 0,
  "e": "As t → ∞ the exponential dies and v → F_α/c, where the drag exactly balances the driving force."
 },
 {
  "id": "dy-008",
  "cat": "dynamics",
  "topic": "Air resistance",
  "diff": "medium",
  "t": "In v(t) = (F_α/c)(1 − e^(−t/τ)), the time constant τ governs:",
  "o": [
   "The total distance that is travelled",
   "The value of the final terminal speed",
   "How quickly the speed levels off",
   "The magnitude of the driving force"
  ],
  "a": 2,
  "e": "τ = m/c sets how fast the exponential approach happens; the terminal value F_α/c is set separately."
 },
 {
  "id": "dy-009",
  "cat": "dynamics",
  "topic": "Harmonic oscillator",
  "diff": "medium",
  "t": "The equation m·z̈ = −kz produces motion that is:",
  "o": [
   "A runaway exponential growth",
   "A steady constant velocity",
   "A single one-off decaying pulse",
   "An oscillation at ω = √(k/m)"
  ],
  "a": 3,
  "e": "Acceleration proportional to minus position is the signature of simple harmonic motion, oscillating at ω = √(k/m)."
 },
 {
  "id": "dy-010",
  "cat": "dynamics",
  "topic": "Harmonic oscillator",
  "diff": "hard",
  "t": "For the spring oscillator, increasing the mass m makes the angular frequency ω:",
  "o": [
   "Larger",
   "Unchanged",
   "Negative",
   "Smaller"
  ],
  "a": 3,
  "e": "ω = √(k/m): a larger mass lowers ω (slower oscillation); a stiffer spring (larger k) raises it."
 },
 {
  "id": "dy-011",
  "cat": "dynamics",
  "topic": "Galilean relativity",
  "diff": "medium",
  "t": "You walk forward at 5 km/h on a train doing 80 km/h. Your speed over the ground is:",
  "o": [
   "75 km/h, found by subtracting one from the other",
   "85 km/h, since the velocities add together",
   "80 km/h, simply the forward speed of the train",
   "5 km/h, which is just your own walking speed"
  ],
  "a": 1,
  "e": "The Galilean rule u′ = u + V₀: velocities add, giving 80 + 5 = 85 km/h relative to the ground."
 },
 {
  "id": "dy-012",
  "cat": "dynamics",
  "topic": "Galilean relativity",
  "diff": "hard",
  "t": "Which quantity is identical for two observers in different inertial frames?",
  "o": [
   "Displacement",
   "Position",
   "Acceleration",
   "Velocity"
  ],
  "a": 2,
  "e": "Differentiating u′ = u + V₀ gives a′ = a: acceleration (and so force) is the same, while position and velocity differ between frames."
 },
 {
  "id": "dy-013",
  "cat": "dynamics",
  "topic": "Fictitious forces",
  "diff": "hard",
  "t": "Fictitious forces such as the centrifugal force show up when:",
  "o": [
   "The body involved has a very large mass",
   "The reference frame moves at constant velocity",
   "The reference frame is itself accelerating",
   "No net force at all acts on the body"
  ],
  "a": 2,
  "e": "If V₀ or r₀ is time-dependent the frame accelerates, and extra (fictitious) forces must be added to make Newton's laws hold there."
 },
 {
  "id": "dy-014",
  "cat": "dynamics",
  "topic": "Momentum",
  "diff": "easy",
  "t": "The momentum of a moving object is defined as:",
  "o": [
   "½mv²",
   "ma",
   "mgh",
   "mv"
  ],
  "a": 3,
  "e": "Momentum p⃗ = mv⃗ (units kg·m/s). ½mv² is kinetic energy; ma is force; mgh is gravitational potential energy."
 },
 {
  "id": "en-001",
  "cat": "energy",
  "topic": "Work",
  "diff": "medium",
  "t": "A waiter carries a tray horizontally at steady height. The holding force does:",
  "o": [
   "Negative work, since it opposes gravity",
   "Zero work, being perpendicular to the motion",
   "A large amount of positive work",
   "Work equal to the tray's weight times distance"
  ],
  "a": 1,
  "e": "Work uses F·ds, the component along the motion. The upward holding force is perpendicular to the horizontal motion, so it does zero work."
 },
 {
  "id": "en-002",
  "cat": "energy",
  "topic": "Work",
  "diff": "easy",
  "t": "For a constant force at angle θ to a straight displacement d, the work is:",
  "o": [
   "F·d·cosθ",
   "F·d·tanθ",
   "F·d·sinθ",
   "F·d / cosθ"
  ],
  "a": 0,
  "e": "Only the component along the motion, F·cosθ, does work: W = |F|cosθ·d. At θ = 90° this is zero."
 },
 {
  "id": "en-003",
  "cat": "energy",
  "topic": "Units",
  "diff": "easy",
  "t": "The joule, the unit of work and energy, is the same as:",
  "o": [
   "1 N/m",
   "1 N·m",
   "1 kg·m/s",
   "1 N·s"
  ],
  "a": 1,
  "e": "Work is force times distance, so 1 J = 1 N·m = 1 kg·m²/s²."
 },
 {
  "id": "en-004",
  "cat": "energy",
  "topic": "Kinetic energy",
  "diff": "medium",
  "t": "A car doubles its speed. Its kinetic energy then becomes:",
  "o": [
   "Twice as large as it was before",
   "Four times as large",
   "Exactly the same as before",
   "Reduced to half of before"
  ],
  "a": 1,
  "e": "E_kin = ½mv² depends on speed squared, so doubling v multiplies the energy by 2² = 4."
 },
 {
  "id": "en-005",
  "cat": "energy",
  "topic": "Potential energy",
  "diff": "medium",
  "t": "The change in potential energy is defined, in terms of work, as:",
  "o": [
   "ΔE_pot = ½W",
   "ΔE_pot = W²",
   "ΔE_pot = −W",
   "ΔE_pot = +W"
  ],
  "a": 2,
  "e": "Potential energy is the cost of placing an object in the field, so ΔE_pot = −W (the work done by the field)."
 },
 {
  "id": "en-006",
  "cat": "energy",
  "topic": "Spring energy",
  "diff": "medium",
  "t": "A spring is stretched twice as far as before. Its stored energy becomes:",
  "o": [
   "Halved",
   "Quadrupled",
   "Unchanged",
   "Doubled"
  ],
  "a": 1,
  "e": "E_pot = ½k(Δx)² grows with the square of the stretch, so twice the stretch stores four times the energy."
 },
 {
  "id": "en-007",
  "cat": "energy",
  "topic": "Conservative forces",
  "diff": "hard",
  "t": "The defining property of a conservative force is that:",
  "o": [
   "It always points vertically downward",
   "It can never do any negative work",
   "Its work around any closed path is zero",
   "It stays constant in size everywhere"
  ],
  "a": 2,
  "e": "Round-trip work is zero, so work depends only on the endpoints, not the path. Gravity, the electric force and springs qualify."
 },
 {
  "id": "en-008",
  "cat": "energy",
  "topic": "Conservative forces",
  "diff": "medium",
  "t": "Which of these is NOT a conservative force?",
  "o": [
   "Friction",
   "The spring force",
   "Gravity",
   "The electrostatic force"
  ],
  "a": 0,
  "e": "Friction (and drag) dissipate energy as heat, so the work around a loop is not zero — they are non-conservative."
 },
 {
  "id": "en-009",
  "cat": "energy",
  "topic": "Conservation of energy",
  "diff": "medium",
  "t": "A ball is released from rest at height h. Ignoring air drag, its speed at the bottom is:",
  "o": [
   "gh",
   "2gh",
   "√(gh)",
   "√(2gh)"
  ],
  "a": 3,
  "e": "Setting mgh = ½mv² and cancelling m gives v = √(2gh); the mass and the shape of the slope don't matter."
 },
 {
  "id": "en-010",
  "cat": "energy",
  "topic": "Conservation of energy",
  "diff": "hard",
  "t": "Why is the energy-conservation method often easier than working with forces?",
  "o": [
   "It needs only the start and end states",
   "It applies only to frictionless inclines",
   "It hands you the travel time for free",
   "It removes the need to know the mass"
  ],
  "a": 0,
  "e": "Comparing energy at two moments skips the force-and-time integration — ideal when you want a speed or height rather than timing."
 },
 {
  "id": "en-011",
  "cat": "energy",
  "topic": "Work–energy theorem",
  "diff": "medium",
  "t": "The work–energy theorem says the net work done on a body equals its change in:",
  "o": [
   "Kinetic energy",
   "Potential energy",
   "Total energy",
   "Momentum"
  ],
  "a": 0,
  "e": "W = ΔE_kin: positive net work speeds an object up, negative net work slows it down."
 },
 {
  "id": "en-012",
  "cat": "energy",
  "topic": "Oscillator energy",
  "diff": "hard",
  "t": "As a frictionless spring oscillates, the kinetic and potential energies:",
  "o": [
   "Both grow steadily larger as time passes",
   "Each remains separately constant in value",
   "Trade off, but their sum stays fixed",
   "Always add up to precisely zero"
  ],
  "a": 2,
  "e": "Energy sloshes between motion (kinetic) and the spring (potential), but the total E_tot = ½mv₀² + ½kz₀² is conserved."
 },
 {
  "id": "mo-001",
  "cat": "momentum",
  "topic": "Conservation",
  "diff": "medium",
  "t": "The total momentum of a system is conserved exactly when:",
  "o": [
   "All the objects have equal masses",
   "No net external force acts on it",
   "The kinetic energy is also conserved",
   "The collision happens to be elastic"
  ],
  "a": 1,
  "e": "F_net = dP/dt, so zero net external force means P is constant — this holds for every collision, elastic or not."
 },
 {
  "id": "mo-002",
  "cat": "momentum",
  "topic": "Conservation vs energy",
  "diff": "hard",
  "t": "In a car crash where the cars crumple together, which statement is true?",
  "o": [
   "Kinetic energy is conserved but momentum is not",
   "Neither momentum nor kinetic energy is conserved",
   "Momentum is conserved but kinetic energy is not",
   "Both momentum and kinetic energy are conserved"
  ],
  "a": 2,
  "e": "Momentum is conserved in any collision with no external force; kinetic energy is lost to heat, sound and deformation, making it inelastic."
 },
 {
  "id": "mo-003",
  "cat": "momentum",
  "topic": "Recoil",
  "diff": "medium",
  "t": "A rifle is far heavier than its bullet. Its recoil speed compared to the bullet's is:",
  "o": [
   "Zero, because the rifle is held firmly",
   "Much smaller, due to its larger mass",
   "Equal in size but opposite in direction",
   "Larger, in order to conserve energy"
  ],
  "a": 1,
  "e": "From V_R = −(m_B/m_R)V_B the momenta are equal and opposite, so the heavy rifle recoils slowly while the light bullet flies fast."
 },
 {
  "id": "mo-004",
  "cat": "momentum",
  "topic": "Inelastic collision",
  "diff": "hard",
  "t": "A moving rail car couples to an identical stationary one. Their speed afterward is:",
  "o": [
   "A quarter of the original speed",
   "The original speed",
   "Half the original speed",
   "Twice the original speed"
  ],
  "a": 2,
  "e": "Momentum conservation with equal masses: mV = 2m·V′, so V′ = V/2 (and half the kinetic energy is lost)."
 },
 {
  "id": "mo-005",
  "cat": "momentum",
  "topic": "Inelastic collision",
  "diff": "hard",
  "t": "When two identical cars couple (one initially still), how much kinetic energy is lost?",
  "o": [
   "None of it",
   "All of it",
   "Exactly half",
   "About a quarter"
  ],
  "a": 2,
  "e": "Before: ½mV². After: ½(2m)(V/2)² = ¼mV². Exactly half the kinetic energy is converted to heat, sound and deformation."
 },
 {
  "id": "mo-006",
  "cat": "momentum",
  "topic": "Elastic collision",
  "diff": "medium",
  "t": "What separates an elastic collision from an inelastic one?",
  "o": [
   "The objects stick together when elastic",
   "External force is absent only when elastic",
   "Momentum is conserved only when elastic",
   "Kinetic energy is conserved when elastic"
  ],
  "a": 3,
  "e": "Both conserve momentum; the elastic case additionally conserves kinetic energy. Sticking together is perfectly inelastic."
 },
 {
  "id": "mo-007",
  "cat": "momentum",
  "topic": "Elastic 1D",
  "diff": "hard",
  "t": "A ball elastically hits a stationary ball of equal mass head-on. Afterward:",
  "o": [
   "Both balls move off at half the speed",
   "The first stops and the second takes the speed",
   "Both balls bounce straight back",
   "The first continues and the second stays put"
  ],
  "a": 1,
  "e": "Equal-mass elastic collisions exchange velocities, so the incoming ball stops dead and the struck ball leaves with the original speed."
 },
 {
  "id": "mo-008",
  "cat": "momentum",
  "topic": "Elastic 1D",
  "diff": "medium",
  "t": "For two equal masses in a 1D elastic collision, the general outcome is that they:",
  "o": [
   "Exchange their velocities",
   "Split their momentum evenly",
   "Each double their speed",
   "Both come to a stop"
  ],
  "a": 0,
  "e": "Solving momentum plus energy conservation for equal masses gives v₁′ = v₂ and v₂′ = v₁: a clean swap of velocities."
 },
 {
  "id": "mo-009",
  "cat": "momentum",
  "topic": "2D collisions",
  "diff": "hard",
  "t": "In a two-dimensional collision, momentum conservation is applied:",
  "o": [
   "Only along the initial line of motion",
   "Only to the faster of the objects",
   "Only to the total combined speed",
   "Separately along each coordinate axis"
  ],
  "a": 3,
  "e": "Momentum is a vector, so it is conserved component-by-component: the x-momenta balance and the y-momenta balance independently."
 },
 {
  "id": "mo-010",
  "cat": "momentum",
  "topic": "Impulse",
  "diff": "medium",
  "t": "Why do airbags and safety nets reduce injury during a sudden stop?",
  "o": [
   "They turn the collision into an elastic one",
   "They build the kinetic energy up gradually",
   "They cut down the total change in momentum",
   "They stretch out the stop, lowering the force"
  ],
  "a": 3,
  "e": "The momentum change is fixed, but spreading the stop over more distance/time reduces the average force (W = F·d), keeping it survivable."
 },
 {
  "id": "mo-011",
  "cat": "momentum",
  "topic": "Units",
  "diff": "easy",
  "t": "The SI units of momentum are:",
  "o": [
   "kg·m/s",
   "kg·m²/s",
   "kg/(m·s)",
   "kg·m/s²"
  ],
  "a": 0,
  "e": "p = mv has units kg·m/s. (kg·m/s² is the newton.)"
 },
 {
  "id": "mo-012",
  "cat": "momentum",
  "topic": "Internal forces",
  "diff": "hard",
  "t": "During a collision the contact forces don't change the system's total momentum because:",
  "o": [
   "They are over far too quickly to matter at all",
   "They are internal and cancel out (Newton 3)",
   "They are exactly zero during the whole contact",
   "They act only on the lighter of the two bodies"
  ],
  "a": 1,
  "e": "By Newton's third law the two contact forces are equal and opposite, so the net internal force is zero and total momentum is unchanged."
 },
 {
  "id": "ro-001",
  "cat": "rotation",
  "topic": "Angular analogy",
  "diff": "easy",
  "t": "Angular velocity ω is the rotational analogue of which linear quantity?",
  "o": [
   "Acceleration",
   "Position",
   "Force",
   "Velocity"
  ],
  "a": 3,
  "e": "ω = dθ/dt mirrors v = dr/dt; angle plays the role of position, so ω is the analogue of velocity."
 },
 {
  "id": "ro-002",
  "cat": "rotation",
  "topic": "Angular analogy",
  "diff": "medium",
  "t": "The rotational analogue of force is:",
  "o": [
   "Moment of inertia",
   "Torque",
   "Angular momentum",
   "Angular velocity"
  ],
  "a": 1,
  "e": "Torque τ⃗ = dL⃗/dt = r⃗ × F⃗ plays the role of force; angular momentum is the analogue of momentum, and I of mass."
 },
 {
  "id": "ro-003",
  "cat": "rotation",
  "topic": "v = ωr",
  "diff": "medium",
  "t": "Two kids ride a merry-go-round, one near the centre, one at the rim. The rim child has:",
  "o": [
   "A larger linear speed v = ωr",
   "A smaller angular velocity ω",
   "An identical linear speed v",
   "A larger angular velocity ω"
  ],
  "a": 0,
  "e": "Both share the same ω, but v = ωr grows with distance from the axis, so the rim child moves faster."
 },
 {
  "id": "ro-004",
  "cat": "rotation",
  "topic": "Moment of inertia",
  "diff": "medium",
  "t": "The moment of inertia is the rotational analogue of:",
  "o": [
   "Velocity",
   "Force",
   "Energy",
   "Mass"
  ],
  "a": 3,
  "e": "I measures resistance to changes in spin, just as mass measures resistance to changes in motion. For a point mass, I = mr²."
 },
 {
  "id": "ro-005",
  "cat": "rotation",
  "topic": "Moment of inertia",
  "diff": "hard",
  "t": "For a point mass, moving it farther from the axis affects its moment of inertia how?",
  "o": [
   "I stays exactly the same",
   "I decreases as the distance grows",
   "I grows with the square of the distance",
   "I grows in direct proportion to the distance"
  ],
  "a": 2,
  "e": "I = mr², so doubling the distance from the axis quadruples the moment of inertia."
 },
 {
  "id": "ro-006",
  "cat": "rotation",
  "topic": "Angular momentum",
  "diff": "medium",
  "t": "Angular momentum is defined by which expression?",
  "o": [
   "L⃗ = ½Iω²",
   "L⃗ = mv⃗",
   "L⃗ = Iα",
   "L⃗ = r⃗ × p⃗"
  ],
  "a": 3,
  "e": "L⃗ = r⃗ × p⃗, and for a rigid body this equals Iω. ½Iω² is rotational energy; Iα relates to torque."
 },
 {
  "id": "ro-007",
  "cat": "rotation",
  "topic": "Conservation",
  "diff": "hard",
  "t": "Angular momentum is conserved precisely when:",
  "o": [
   "The kinetic energy is conserved",
   "The moment of inertia is fixed",
   "No net external torque acts",
   "No net external force acts"
  ],
  "a": 2,
  "e": "Since τ⃗ = dL⃗/dt, zero net torque means L⃗ is constant. (Zero net force conserves linear momentum — a classic trap.)"
 },
 {
  "id": "ro-008",
  "cat": "rotation",
  "topic": "Conservation",
  "diff": "hard",
  "t": "A spinning skater pulls their arms in and speeds up. This happens because:",
  "o": [
   "Their applied torque has suddenly increased a lot",
   "Their moment of inertia drops, so ω rises",
   "Their total angular momentum has increased",
   "Friction is quietly feeding in some extra energy"
  ],
  "a": 1,
  "e": "With no external torque, L = Iω is conserved. Pulling the arms in lowers I, so ω must rise to compensate."
 },
 {
  "id": "ro-009",
  "cat": "rotation",
  "topic": "Rotational energy",
  "diff": "medium",
  "t": "The rotational kinetic energy of a spinning body is:",
  "o": [
   "½mv²",
   "Iα",
   "Iω",
   "½Iω²"
  ],
  "a": 3,
  "e": "E_rot = ½Iω², the exact analogue of ½mv²; it can also be written as |L|²/2I."
 },
 {
  "id": "os-001",
  "cat": "oscillations",
  "topic": "SHM",
  "diff": "easy",
  "t": "The natural angular frequency of a mass–spring oscillator is:",
  "o": [
   "√(k/m)",
   "√(m/k)",
   "k/m",
   "m/k"
  ],
  "a": 0,
  "e": "ω₀ = √(k/m): a stiffer spring or a lighter mass oscillates faster."
 },
 {
  "id": "os-002",
  "cat": "oscillations",
  "topic": "SHM energy",
  "diff": "medium",
  "t": "Where in its swing does a frictionless oscillator carry the most kinetic energy?",
  "o": [
   "It is the same at every point of the swing",
   "Exactly one quarter of the way out",
   "Passing through the central equilibrium point",
   "At the turning points of maximum displacement"
  ],
  "a": 2,
  "e": "At the centre all the energy is kinetic (maximum speed); at the turning points it is all potential (momentarily at rest)."
 },
 {
  "id": "os-003",
  "cat": "oscillations",
  "topic": "Damping",
  "diff": "medium",
  "t": "In the notes, the damping force is modelled as one that is:",
  "o": [
   "Always proportional to the acceleration",
   "Constant in both its size and direction",
   "Proportional to velocity, opposing motion",
   "Proportional to the displacement from rest"
  ],
  "a": 2,
  "e": "The damping force is F_d = −bv: proportional to velocity and always opposing the motion, bleeding energy away."
 },
 {
  "id": "os-004",
  "cat": "oscillations",
  "topic": "Damping regimes",
  "diff": "hard",
  "t": "An underdamped oscillator (b²/4m² < k/m) behaves in which way?",
  "o": [
   "It creeps slowly back to rest without oscillating",
   "It oscillates with a steadily decaying amplitude",
   "Its amplitude keeps growing larger over time",
   "It holds a perfectly constant amplitude forever"
  ],
  "a": 1,
  "e": "Light damping gives complex roots: the system still oscillates (at ω′) but inside a shrinking exponential envelope."
 },
 {
  "id": "os-005",
  "cat": "oscillations",
  "topic": "Damping regimes",
  "diff": "hard",
  "t": "What best characterises the overdamped case (b²/4m² > k/m)?",
  "o": [
   "A faster-than-usual oscillation",
   "A slow return to rest, no oscillation",
   "Sustained resonance build-up",
   "Amplitude growing linearly in time"
  ],
  "a": 1,
  "e": "With strong damping the roots are real and negative, so the system creeps back to equilibrium without oscillating."
 },
 {
  "id": "os-006",
  "cat": "oscillations",
  "topic": "Damped frequency",
  "diff": "medium",
  "t": "Compared with ω₀, the oscillation frequency ω′ of an underdamped system is:",
  "o": [
   "Lower",
   "Higher",
   "Zero",
   "Identical"
  ],
  "a": 0,
  "e": "ω′ = √(k/m − b²/4m²) is smaller than ω₀ = √(k/m): damping slows the oscillation slightly."
 },
 {
  "id": "os-007",
  "cat": "oscillations",
  "topic": "Shock absorbers",
  "diff": "medium",
  "t": "Car shock absorbers are tuned near critical damping so the body:",
  "o": [
   "Bounces up and down several times after a bump",
   "Settles fast without oscillating or wallowing",
   "Never moves at all no matter how big the bump",
   "Resonates gently with the rhythm of the road"
  ],
  "a": 1,
  "e": "Critical damping returns to rest as fast as possible without overshoot — neither bouncing (underdamped) nor sluggish (overdamped)."
 },
 {
  "id": "os-008",
  "cat": "oscillations",
  "topic": "Driven oscillator",
  "diff": "hard",
  "t": "For a driven oscillator, the steady response grows largest when the driving frequency ω:",
  "o": [
   "Sits well below the natural ω₀",
   "Matches the natural frequency ω₀",
   "Sits well above the natural ω₀",
   "Is held at exactly zero"
  ],
  "a": 1,
  "e": "The response carries a factor 1/(ω₀² − ω²), which blows up as ω approaches ω₀ — that is resonance."
 },
 {
  "id": "os-009",
  "cat": "oscillations",
  "topic": "Resonance",
  "diff": "hard",
  "t": "At exact resonance (ω = ω₀) in the ideal undamped case, the amplitude:",
  "o": [
   "Stays large but perfectly constant in size",
   "Grows linearly with time, without bound",
   "Cycles back and forth between two fixed values",
   "Decays away to zero fairly quickly after a while"
  ],
  "a": 1,
  "e": "Taking the limit ω → ω₀ gives a term ∝ t·sin(ω₀t): the amplitude grows steadily, so energy heads to infinity ('self-destructs')."
 },
 {
  "id": "os-010",
  "cat": "oscillations",
  "topic": "Resonance",
  "diff": "medium",
  "t": "Pushing a child's swing to ever-greater heights works only if you push:",
  "o": [
   "In time with the swing's natural rhythm",
   "Only once every second or third swing",
   "At completely random, unplanned moments",
   "As hard as you possibly can each time"
  ],
  "a": 0,
  "e": "Matching the drive to the natural frequency (resonance) lets each push add energy in step, building the amplitude."
 },
 {
  "id": "os-011",
  "cat": "oscillations",
  "topic": "Resonance damage",
  "diff": "medium",
  "t": "Why does a real resonating system reach a large but finite amplitude, not infinite?",
  "o": [
   "Real damping caps the resonance peak",
   "The driving force eventually runs out",
   "The frequency ω₀ drifts over time",
   "Energy is simply not conserved"
  ],
  "a": 0,
  "e": "The unbounded growth is the ideal undamped result; any real damping limits the resonance peak to a finite height."
 },
 {
  "id": "os-012",
  "cat": "oscillations",
  "topic": "Energy conservation",
  "diff": "hard",
  "t": "The total energy of a frictionless oscillator stays constant because:",
  "o": [
   "The oscillating mass slowly varies",
   "The amplitude gradually decays",
   "The spring constant keeps changing",
   "The sin² and cos² terms sum to one"
  ],
  "a": 3,
  "e": "Adding the kinetic and potential energies, the time-dependent parts combine via sin² + cos² = 1, leaving a constant total."
 },
 {
  "id": "wa-001",
  "cat": "waves",
  "topic": "Wave types",
  "diff": "easy",
  "t": "In a transverse wave, the particles of the medium move:",
  "o": [
   "At right angles to the wave's travel",
   "In small circles around the source",
   "Only ever at the wave's own speed",
   "Along the direction the wave travels"
  ],
  "a": 0,
  "e": "Transverse: motion is perpendicular to travel (e.g. a string). Longitudinal waves (sound) move the medium along the travel direction."
 },
 {
  "id": "wa-002",
  "cat": "waves",
  "topic": "Wave types",
  "diff": "easy",
  "t": "Sound travelling through air is which kind of wave?",
  "o": [
   "Transverse",
   "Standing",
   "Electromagnetic",
   "Longitudinal"
  ],
  "a": 3,
  "e": "Sound is longitudinal: air is compressed and rarefied along the direction the wave travels."
 },
 {
  "id": "wa-003",
  "cat": "waves",
  "topic": "What waves carry",
  "diff": "medium",
  "t": "As a wave crosses a still pond, what actually travels across the pond?",
  "o": [
   "Energy, while the water bobs in place",
   "Nothing physical travels at all",
   "Both the water and the energy at once",
   "The body of water itself"
  ],
  "a": 0,
  "e": "A wave transports energy, not matter; each bit of water just oscillates about its rest position."
 },
 {
  "id": "wa-004",
  "cat": "waves",
  "topic": "v = λf",
  "diff": "easy",
  "t": "How are a wave's speed, wavelength and frequency related?",
  "o": [
   "v = λ f",
   "v = λ + f",
   "v = f / λ",
   "v = λ / f"
  ],
  "a": 0,
  "e": "One wavelength passes per period, so v = λ/T = λf."
 },
 {
  "id": "wa-005",
  "cat": "waves",
  "topic": "v = λf",
  "diff": "medium",
  "t": "A wave's speed is fixed by its medium. If its frequency rises, the wavelength must:",
  "o": [
   "Decrease",
   "Become zero",
   "Increase",
   "Stay the same"
  ],
  "a": 0,
  "e": "With v fixed and v = λf, raising f forces λ down so the product stays constant."
 },
 {
  "id": "wa-006",
  "cat": "waves",
  "topic": "Speed on a string",
  "diff": "hard",
  "t": "On a stretched string, the wave speed v = √(F/μ) increases when you:",
  "o": [
   "Make the string considerably longer",
   "Switch to a thicker, heavier string",
   "Loosen the string's tension",
   "Tighten the string further"
  ],
  "a": 3,
  "e": "Higher tension F raises the speed; larger mass-per-length μ lowers it. That is why thick (heavy) strings sound lower."
 },
 {
  "id": "wa-007",
  "cat": "waves",
  "topic": "Wave equation",
  "diff": "hard",
  "t": "The 1D wave equation relates the second time-derivative of displacement to:",
  "o": [
   "The first space-derivative of the displacement",
   "The second space-derivative, times v²",
   "The plain displacement value at that point",
   "The wave's overall amplitude at that moment"
  ],
  "a": 1,
  "e": "∂²u/∂t² = v²·∂²u/∂x²: the temporal curvature equals v² times the spatial curvature."
 },
 {
  "id": "wa-008",
  "cat": "waves",
  "topic": "Dispersion relation",
  "diff": "medium",
  "t": "Putting a sine wave into the wave equation gives the dispersion relation:",
  "o": [
   "ω = k / v",
   "ω = v k",
   "ω = v + k",
   "ω = v / k"
  ],
  "a": 1,
  "e": "ω = vk, which is just v = λf rewritten with k = 2π/λ and ω = 2π/T."
 },
 {
  "id": "wa-009",
  "cat": "waves",
  "topic": "Reflection",
  "diff": "medium",
  "t": "A pulse on a string reflects off a fixed end. The reflected pulse is:",
  "o": [
   "Doubled in its height",
   "Inverted, i.e. flipped upside-down",
   "Stopped dead at the wall",
   "Upright and otherwise unchanged"
  ],
  "a": 1,
  "e": "A fixed end inverts the pulse; a free end reflects it upright."
 },
 {
  "id": "wa-010",
  "cat": "waves",
  "topic": "Superposition",
  "diff": "medium",
  "t": "When two waves overlap on a string, the resulting displacement is:",
  "o": [
   "Always exactly zero",
   "The sum of the two displacements",
   "The product of the two waves",
   "The larger of the two waves"
  ],
  "a": 1,
  "e": "Because the wave equation is linear, displacements simply add (superposition), producing interference."
 },
 {
  "id": "wa-011",
  "cat": "waves",
  "topic": "Standing waves",
  "diff": "hard",
  "t": "On a guitar string fixed at both ends, only certain frequencies survive because:",
  "o": [
   "The string can vibrate only slowly",
   "The player deliberately selects them",
   "Friction quietly removes the others",
   "Only whole half-wavelengths fit the ends"
  ],
  "a": 3,
  "e": "The boundary condition k_n = nπ/L allows only a discrete ladder of standing waves, with f_n = n·v/2L."
 },
 {
  "id": "wa-012",
  "cat": "waves",
  "topic": "Standing waves",
  "diff": "medium",
  "t": "A node of a standing wave is a point that:",
  "o": [
   "Carries the highest speed",
   "Never moves from its rest position",
   "Travels along with the wave",
   "Swings with the greatest amplitude"
  ],
  "a": 1,
  "e": "Nodes are the fixed points where sin(k_n x) = 0, so the displacement is always zero there."
 },
 {
  "id": "wa-013",
  "cat": "waves",
  "topic": "Wave energy",
  "diff": "hard",
  "t": "How does the energy carried by a wave depend on its amplitude?",
  "o": [
   "Inversely with the amplitude",
   "Not at all — it is independent",
   "In direct proportion to the amplitude",
   "In proportion to the amplitude squared"
  ],
  "a": 3,
  "e": "Power and energy go as A², so doubling the amplitude carries four times the energy. (This becomes |Ψ|² in quantum mechanics.)"
 },
 {
  "id": "ql-001",
  "cat": "qlight",
  "topic": "Black body",
  "diff": "easy",
  "t": "A black body is best described as an object that:",
  "o": [
   "Absorbs only visible wavelengths",
   "Reflects every bit of light hitting it",
   "Absorbs all radiation that hits it",
   "Emits no radiation whatsoever"
  ],
  "a": 2,
  "e": "An ideal black body absorbs all incident radiation; a small hole into a cavity is an excellent real approximation."
 },
 {
  "id": "ql-002",
  "cat": "qlight",
  "topic": "Wien's law",
  "diff": "medium",
  "t": "As a glowing object heats up, the peak of its emitted spectrum shifts toward:",
  "o": [
   "Longer wavelengths, appearing redder",
   "Shorter wavelengths, appearing bluer",
   "Zero wavelength almost instantly",
   "No shift at all in the peak"
  ],
  "a": 1,
  "e": "Wien's law λ_max = b/T: higher T means a shorter peak wavelength, so hot objects glow red, then white-blue."
 },
 {
  "id": "ql-003",
  "cat": "qlight",
  "topic": "Wien's law",
  "diff": "hard",
  "t": "If a star's absolute temperature doubles, its peak emission wavelength:",
  "o": [
   "Halves",
   "Doubles",
   "Quadruples",
   "Is unchanged"
  ],
  "a": 0,
  "e": "λ_max = b/T is inversely proportional to T, so doubling T halves the peak wavelength."
 },
 {
  "id": "ql-004",
  "cat": "qlight",
  "topic": "Bohr model",
  "diff": "medium",
  "t": "In the Bohr model, the allowed orbit radii grow with the quantum number n as:",
  "o": [
   "In proportion to n",
   "In proportion to n²",
   "In proportion to √n",
   "In proportion to 1/n"
  ],
  "a": 1,
  "e": "r_n = a₀n², where a₀ ≈ 0.0529 nm is the Bohr radius (the n = 1 orbit)."
 },
 {
  "id": "ql-005",
  "cat": "qlight",
  "topic": "Energy levels",
  "diff": "hard",
  "t": "Hydrogen's energy levels E_n = −13.6/n² eV are negative. What does that sign mean?",
  "o": [
   "The energy value is imaginary",
   "The atom is fundamentally unstable",
   "The electron carries a negative mass",
   "The electron is bound to the atom"
  ],
  "a": 3,
  "e": "Negative energy means the electron is bound; E = 0 is a free electron, so freeing it costs energy."
 },
 {
  "id": "ql-006",
  "cat": "qlight",
  "topic": "Ionization",
  "diff": "medium",
  "t": "The ionization energy of hydrogen from its ground state is about:",
  "o": [
   "13.6 eV",
   "27.2 eV",
   "3.4 eV",
   "1.1 eV"
  ],
  "a": 0,
  "e": "Since E₁ = −13.6 eV and E∞ = 0, removing the electron costs |E₁| = 13.6 eV, matching experiment."
 },
 {
  "id": "ql-007",
  "cat": "qlight",
  "topic": "Spectral lines",
  "diff": "hard",
  "t": "An atom emits light only at sharp, specific wavelengths because:",
  "o": [
   "The nucleus vibrates at random",
   "Only specific gaps between levels exist",
   "Photons may carry any energy at all",
   "Electrons may hold any energy at all"
  ],
  "a": 1,
  "e": "Transitions occur between discrete levels, so hf = E_i − E_f takes only specific values — a line spectrum unique to each element."
 },
 {
  "id": "ql-008",
  "cat": "qlight",
  "topic": "Spectral series",
  "diff": "medium",
  "t": "In the Rydberg formula, transitions ending on n_f = 2 give which (visible) series?",
  "o": [
   "The Balmer series",
   "The Lyman series",
   "The Paschen series",
   "The Brackett series"
  ],
  "a": 0,
  "e": "Balmer (n_f = 2) lines are visible; Lyman (n_f = 1) is ultraviolet; Paschen and Brackett (n_f = 3, 4) are infrared."
 },
 {
  "id": "ql-009",
  "cat": "qlight",
  "topic": "de Broglie",
  "diff": "medium",
  "t": "The de Broglie wavelength of a particle is given by:",
  "o": [
   "λ = m·v / h",
   "λ = h / c",
   "λ = h / (m·v)",
   "λ = h·m·v"
  ],
  "a": 2,
  "e": "λ = h/(mv) = h/p: faster or heavier particles have shorter wavelengths."
 },
 {
  "id": "ql-010",
  "cat": "qlight",
  "topic": "de Broglie",
  "diff": "hard",
  "t": "Why don't we notice the wave nature of an everyday object such as a thrown ball?",
  "o": [
   "An ordinary ball simply has no wavelength at all",
   "Its de Broglie wavelength is far too small",
   "Gravity completely cancels the wave out",
   "The surrounding air quickly absorbs the wave"
  ],
  "a": 1,
  "e": "λ = h/(mv) is fantastically tiny for macroscopic masses, so wave effects are unobservable; for electrons λ is measurable."
 },
 {
  "id": "ql-011",
  "cat": "qlight",
  "topic": "Double slit",
  "diff": "hard",
  "t": "Electrons fired one at a time at a double slit still build an interference pattern, showing:",
  "o": [
   "The detector must be faulty",
   "The electrons collide with each other",
   "Electrons are strictly particles",
   "Each electron interferes with itself"
  ],
  "a": 3,
  "e": "Even single electrons interfere, so each is delocalized and effectively goes through both slits; where it lands is probabilistic."
 },
 {
  "id": "ql-012",
  "cat": "qlight",
  "topic": "Double slit",
  "diff": "medium",
  "t": "The bright fringes in the electron double-slit experiment occur where:",
  "o": [
   "d·tanθ = mλ",
   "d·sinθ = mλ",
   "d / sinθ = mλ",
   "d·cosθ = mλ"
  ],
  "a": 1,
  "e": "d·sinθ = mλ — exactly the classical condition for constructive interference of waves."
 },
 {
  "id": "ql-013",
  "cat": "qlight",
  "topic": "Uncertainty",
  "diff": "hard",
  "t": "Heisenberg's uncertainty principle Δx·Δp ≥ ℏ/2 tells us that:",
  "o": [
   "Our laboratory instruments are merely too crude",
   "Position and momentum can't both be exact",
   "Particles do not possess any position at all",
   "A particle's momentum is always exactly zero"
  ],
  "a": 1,
  "e": "It is a fundamental limit of nature, not a measurement flaw: pinning down position perfectly makes momentum completely uncertain."
 },
 {
  "id": "ql-014",
  "cat": "qlight",
  "topic": "Duality",
  "diff": "medium",
  "t": "The modern view of wave–particle duality holds that:",
  "o": [
   "Only light possesses both natures",
   "Light is a wave and matter is a particle",
   "Both light and matter show both natures",
   "Duality is limited to photons alone"
  ],
  "a": 2,
  "e": "Particles have wave properties and waves have particle properties; which you observe depends on the experiment."
 },
 {
  "id": "qm-001",
  "cat": "qm",
  "topic": "Wave function",
  "diff": "medium",
  "t": "In quantum mechanics, the wave function Ψ of a particle:",
  "o": [
   "Is always a purely real number",
   "Completely specifies its quantum state",
   "Gives the exact path it will follow",
   "Is equal to the particle's energy"
  ],
  "a": 1,
  "e": "Ψ holds everything knowable about the system; it is generally complex-valued and predicts probabilities, not exact paths."
 },
 {
  "id": "qm-002",
  "cat": "qm",
  "topic": "Probability density",
  "diff": "medium",
  "t": "The probability of finding a particle in a region is obtained from Ψ by taking:",
  "o": [
   "|Ψ|² integrated over the region",
   "Ψ multiplied by the energy",
   "The value of Ψ itself there",
   "The derivative of Ψ there"
  ],
  "a": 0,
  "e": "The probability density is ρ = |Ψ|², so P = ∫|Ψ|²dx over the region — the area under the |Ψ|² curve."
 },
 {
  "id": "qm-003",
  "cat": "qm",
  "topic": "Normalization",
  "diff": "medium",
  "t": "The condition ∫|Ψ|²dx = 1 over all space expresses the fact that:",
  "o": [
   "The total energy is conserved",
   "The particle must be found somewhere",
   "The particle has exactly unit mass",
   "The wave function is purely real"
  ],
  "a": 1,
  "e": "Total probability over all space is 1 because the particle exists somewhere with certainty."
 },
 {
  "id": "qm-004",
  "cat": "qm",
  "topic": "Operators",
  "diff": "hard",
  "t": "The momentum operator in position space is:",
  "o": [
   "p̂ = −iℏ ∂/∂x",
   "p̂ = ℏ²/2m",
   "p̂ = x",
   "p̂ = m·v"
  ],
  "a": 0,
  "e": "p̂_x = −iℏ ∂/∂x acts on Ψ, while the position operator is simply x̂ = x (multiply by x)."
 },
 {
  "id": "qm-005",
  "cat": "qm",
  "topic": "Hermiticity",
  "diff": "hard",
  "t": "Observables are Hermitian operators because Hermiticity guarantees that:",
  "o": [
   "The wave function stays normalized",
   "The operator is simple to invert",
   "The operator commutes with all others",
   "The measured values come out real"
  ],
  "a": 3,
  "e": "Measurements yield real numbers, and Hermitian operators (Â† = Â) have real expectation values, so observables must be Hermitian."
 },
 {
  "id": "qm-006",
  "cat": "qm",
  "topic": "Linearity",
  "diff": "medium",
  "t": "An operator  is linear if, for any states Ψ, φ and constants a, b:",
  "o": [
   "Â(Ψ·φ) = ÂΨ · Âφ",
   "ÂΨ = Ψ + a always",
   "Â(Ψ) = Ψ in all cases",
   "Â(aΨ + bφ) = a·ÂΨ + b·Âφ"
  ],
  "a": 3,
  "e": "Linearity means the operator distributes over sums and pulls out constants, which preserves superposition."
 },
 {
  "id": "qm-007",
  "cat": "qm",
  "topic": "Expectation value",
  "diff": "medium",
  "t": "An expectation value ⟨Â⟩ in quantum mechanics represents:",
  "o": [
   "The uncertainty of the measurement",
   "The single value always measured",
   "The average over many measurements",
   "The largest result that is possible"
  ],
  "a": 2,
  "e": "⟨Â⟩ = ∫Ψ*ÂΨ dx is the long-run average of many measurements on identically prepared systems — like a die's average of 3.5."
 },
 {
  "id": "qm-008",
  "cat": "qm",
  "topic": "Commutators",
  "diff": "hard",
  "t": "Two observables can be known together to arbitrary precision when their commutator is:",
  "o": [
   "Equal to iℏ",
   "As large as possible",
   "A negative number",
   "Equal to zero"
  ],
  "a": 3,
  "e": "[Â,B̂] = 0 means the operators commute (order doesn't matter), so the quantities are compatible and jointly measurable."
 },
 {
  "id": "qm-009",
  "cat": "qm",
  "topic": "Commutators",
  "diff": "hard",
  "t": "The canonical commutator of position and momentum is:",
  "o": [
   "[x̂, p̂] = 1",
   "[x̂, p̂] = ℏ/2",
   "[x̂, p̂] = iℏ",
   "[x̂, p̂] = 0"
  ],
  "a": 2,
  "e": "[x̂, p̂_x] = iℏ. Being non-zero, it makes position and momentum incompatible."
 },
 {
  "id": "qm-010",
  "cat": "qm",
  "topic": "Origin of uncertainty",
  "diff": "hard",
  "t": "In the operator formalism, the uncertainty principle Δx·Δp ≥ ℏ/2 arises because:",
  "o": [
   "Energy in the atom is quantized",
   "Position and momentum operators don't commute",
   "A measurement always disturbs the particle",
   "The wave function Ψ is normalized"
  ],
  "a": 1,
  "e": "The general bound ΔA·ΔB ≥ ½|⟨[Â,B̂]⟩| with [x̂,p̂] = iℏ gives Δx·Δp ≥ ℏ/2 — uncertainty comes from non-commuting operators."
 }
];
