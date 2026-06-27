/* Physics Study Guide — quiz question bank. Auto-generated from questions.json. */
window.QUIZ_QUESTIONS = [
 {
  "id": "f-001",
  "cat": "foundations",
  "topic": "Scientific method",
  "diff": "easy",
  "t": "What sets a scientific theory apart, according to the notes?",
  "o": [
   "It can in principle be proven wrong by an experiment",
   "It is endorsed by a respected, well-known physicist",
   "It has so far never once been contradicted by anyone",
   "It relies on suitably advanced and rigorous mathematics"
  ],
  "a": 0,
  "e": "Science is defined by falsification: a theory must make a prediction an experiment could, in principle, refute.",
  "src": "guide"
 },
 {
  "id": "f-002",
  "cat": "foundations",
  "topic": "Quantities & units",
  "diff": "easy",
  "t": "A physical quantity always consists of which two parts?",
  "o": [
   "A numerical value together with its unit",
   "A governing formula and an associated constant",
   "A defining symbol and a written-out definition",
   "A direction together with a magnitude"
  ],
  "a": 0,
  "e": "Measuring means comparing to a reference scale, so every quantity has a value and a unit (e.g. 5 m).",
  "src": "guide"
 },
 {
  "id": "f-003",
  "cat": "foundations",
  "topic": "Displacement vs distance",
  "diff": "medium",
  "t": "You walk 4 m east, then 4 m back west. Which pair of values is correct?",
  "o": [
   "Distance 8 m and displacement 8 m",
   "Distance 0 m and displacement 8 m",
   "Distance 4 m and displacement 4 m",
   "Distance 8 m and displacement 0 m"
  ],
  "a": 3,
  "e": "Distance is the path length (4 + 4 = 8 m); displacement is the net position change, which is zero since you end where you started.",
  "src": "guide"
 },
 {
  "id": "f-004",
  "cat": "foundations",
  "topic": "Displacement vs distance",
  "diff": "easy",
  "t": "Which statement about displacement and distance is correct?",
  "o": [
   "Distance may be negative but displacement may not",
   "They have equal magnitude in every situation",
   "Both are always non-negative scalar quantities",
   "Displacement carries a sign while distance does not"
  ],
  "a": 3,
  "e": "Displacement Δx = x_f − x_i has a direction (sign); distance d = |Δx| is a non-negative length. They match only for straight-line motion.",
  "src": "guide"
 },
 {
  "id": "f-005",
  "cat": "foundations",
  "topic": "Velocity",
  "diff": "medium",
  "t": "On a position–time graph, the instantaneous velocity at a point equals:",
  "o": [
   "The mean height across the whole graph",
   "The slope of the tangent at that point",
   "The height of the curve at that point",
   "The area beneath the curve up to that point"
  ],
  "a": 1,
  "e": "v = dx/dt is the slope of the tangent to x(t); the average velocity is the slope of a secant between two points.",
  "src": "guide"
 },
 {
  "id": "f-006",
  "cat": "foundations",
  "topic": "Speed vs velocity",
  "diff": "easy",
  "t": "How do speed and velocity differ from one another?",
  "o": [
   "Speed carries a direction, but velocity never does",
   "Speed is the magnitude of velocity, with no direction",
   "Velocity is just |speed| and so is never negative",
   "They are exactly identical in every possible situation"
  ],
  "a": 1,
  "e": "Speed S = |v| is a non-negative scalar; velocity also carries a direction and can be negative.",
  "src": "guide"
 },
 {
  "id": "f-007",
  "cat": "foundations",
  "topic": "Acceleration",
  "diff": "medium",
  "t": "A car drives around a bend at a steady 50 km/h. Is it accelerating?",
  "o": [
   "No, since acceleration strictly requires a speed change",
   "Only if it also happens to be steadily speeding up",
   "Yes, because its direction (so its velocity) changes",
   "No, because the magnitude of its speed stays constant"
  ],
  "a": 2,
  "e": "Acceleration is the rate of change of velocity, a vector. Changing direction changes velocity even at constant speed, so it accelerates.",
  "src": "guide"
 },
 {
  "id": "f-008",
  "cat": "foundations",
  "topic": "Calculus of motion",
  "diff": "medium",
  "t": "Acceleration is related to position by which of these?",
  "o": [
   "The second derivative of position with respect to time",
   "The first derivative of position with respect to time",
   "The time-integral of velocity taken over the motion",
   "Position divided by the elapsed time squared"
  ],
  "a": 0,
  "e": "a = dv/dt = d²x/dt²: velocity is the first derivative of position, acceleration the second.",
  "src": "guide"
 },
 {
  "id": "f-009",
  "cat": "foundations",
  "topic": "Constant acceleration",
  "diff": "medium",
  "t": "Under constant acceleration, the position–time graph takes what shape?",
  "o": [
   "A sloped straight line of fixed gradient",
   "A parabola (quadratic curve)",
   "A rising exponential curve",
   "A flat horizontal straight line"
  ],
  "a": 1,
  "e": "x(t) = ½a₀t² + v₀t + x₀ is quadratic, so the graph is a parabola; its derivative (velocity) is the straight line.",
  "src": "guide"
 },
 {
  "id": "f-010",
  "cat": "foundations",
  "topic": "Constant velocity",
  "diff": "easy",
  "t": "If the velocity is constant, what are the acceleration and the position graph?",
  "o": [
   "Steadily rising acceleration, with position curving up",
   "Constant non-zero acceleration, with position a parabola",
   "Zero acceleration, with position a sloped straight line",
   "Zero acceleration, with position a flat horizontal line"
  ],
  "a": 2,
  "e": "Constant v means a = 0, and x(t) = v₀t + x₀ is a straight line whose slope is v₀.",
  "src": "guide"
 },
 {
  "id": "f-011",
  "cat": "foundations",
  "topic": "3D motion",
  "diff": "hard",
  "t": "In 3D, when does distance travelled equal the magnitude of the displacement?",
  "o": [
   "Never — in three dimensions they always differ",
   "Only when the moving object has constant speed",
   "Always, since the two are defined to be equal",
   "Only for straight-line motion with no reversal"
  ],
  "a": 3,
  "e": "A curved route is longer than the straight-line displacement, so d ≠ |Δr⃗| in general; they match only for straight, non-reversing motion.",
  "src": "guide"
 },
 {
  "id": "f-012",
  "cat": "foundations",
  "topic": "3D motion",
  "diff": "easy",
  "t": "To get the velocity from a 3D position vector r⃗(t) = (x, y, z), you:",
  "o": [
   "Multiply each component by the total elapsed time",
   "Take the overall magnitude of the position vector",
   "Add the three position components all together",
   "Differentiate each component with respect to time"
  ],
  "a": 3,
  "e": "Velocity is found component-by-component: v⃗ = dr⃗/dt = (dx/dt, dy/dt, dz/dt).",
  "src": "guide"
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
  "e": "The law of inertia: motion needs no cause, only a change of motion does. With zero net force, velocity stays constant (including zero).",
  "src": "guide"
 },
 {
  "id": "dy-002",
  "cat": "dynamics",
  "topic": "Newton's 2nd law",
  "diff": "medium",
  "t": "Which is the most general statement of Newton's second law?",
  "o": [
   "p = mv, i.e. momentum is mass times velocity",
   "F = ma, valid in absolutely every case",
   "F⃗ = dp⃗/dt, the rate of change of momentum",
   "F = mv, i.e. force is equal to momentum"
  ],
  "a": 2,
  "e": "F⃗ = dp⃗/dt is the general law. F = ma is the special case for constant mass; it fails for systems like rockets that lose mass.",
  "src": "guide"
 },
 {
  "id": "dy-003",
  "cat": "dynamics",
  "topic": "Newton's 2nd law",
  "diff": "medium",
  "t": "F = ma follows from F = dp/dt only when mass is constant because then:",
  "o": [
   "The acceleration is guaranteed to be constant",
   "The mass can be taken outside the time derivative",
   "The velocity of the object has to be zero",
   "The total momentum of the object is zero"
  ],
  "a": 1,
  "e": "With m constant, d(mv⃗)/dt = m·dv⃗/dt = ma⃗. If m varies in time it cannot be pulled out of the derivative.",
  "src": "guide"
 },
 {
  "id": "dy-004",
  "cat": "dynamics",
  "topic": "Newton's 3rd law",
  "diff": "medium",
  "t": "A book rests on a table. The reaction to 'Earth pulls the book down' is:",
  "o": [
   "The book pushing downward on the table",
   "The table pushing upward on the book",
   "The floor pushing upward on the table",
   "The book pulling upward on the Earth"
  ],
  "a": 3,
  "e": "Action–reaction pairs act on different bodies and are the same type of force. The reaction to gravity on the book is the book's gravity on Earth.",
  "src": "guide"
 },
 {
  "id": "dy-005",
  "cat": "dynamics",
  "topic": "Units",
  "diff": "easy",
  "t": "One newton is equivalent to which combination of base units?",
  "o": [
   "kg·m²/s²",
   "kg·m/s",
   "kg·m/s²",
   "kg/s²"
  ],
  "a": 2,
  "e": "From F = ma, 1 N = 1 kg × 1 m/s² = 1 kg·m/s². (kg·m²/s² is the joule.)",
  "src": "guide"
 },
 {
  "id": "dy-006",
  "cat": "dynamics",
  "topic": "Free fall",
  "diff": "medium",
  "t": "In a vacuum, why do a hammer and a feather fall side by side?",
  "o": [
   "Air resistance acts equally on each of them",
   "The mass cancels, so both accelerate at g",
   "Gravity happens to pull harder on the feather",
   "The two objects have exactly equal weight"
  ],
  "a": 1,
  "e": "Setting F_g = ma gives a = g independent of mass — the mass cancels. In a vacuum there is no drag to hold the feather back.",
  "src": "guide"
 },
 {
  "id": "dy-007",
  "cat": "dynamics",
  "topic": "Air resistance",
  "diff": "hard",
  "t": "With drag F = −cv, a constantly driven object reaches a terminal velocity of:",
  "o": [
   "c divided by F_α",
   "F_α divided by c",
   "F_α multiplied by c",
   "F_α divided by m"
  ],
  "a": 1,
  "e": "As t → ∞ the exponential dies and v → F_α/c, where the drag exactly balances the driving force.",
  "src": "guide"
 },
 {
  "id": "dy-008",
  "cat": "dynamics",
  "topic": "Air resistance",
  "diff": "medium",
  "t": "In v(t) = (F_α/c)(1 − e^(−t/τ)), the time constant τ governs:",
  "o": [
   "The value of the final terminal speed",
   "The magnitude of the driving force",
   "The total distance that is travelled",
   "How quickly the speed levels off"
  ],
  "a": 3,
  "e": "τ = m/c sets how fast the exponential approach happens; the terminal value F_α/c is set separately.",
  "src": "guide"
 },
 {
  "id": "dy-009",
  "cat": "dynamics",
  "topic": "Harmonic oscillator",
  "diff": "medium",
  "t": "The equation m·z̈ = −kz produces motion that is:",
  "o": [
   "A steady constant velocity",
   "A runaway exponential growth",
   "A single one-off decaying pulse",
   "An oscillation at ω = √(k/m)"
  ],
  "a": 3,
  "e": "Acceleration proportional to minus position is the signature of simple harmonic motion, oscillating at ω = √(k/m).",
  "src": "guide"
 },
 {
  "id": "dy-010",
  "cat": "dynamics",
  "topic": "Harmonic oscillator",
  "diff": "hard",
  "t": "For the spring oscillator, increasing the mass m makes the angular frequency ω:",
  "o": [
   "Larger",
   "Negative",
   "Smaller",
   "Unchanged"
  ],
  "a": 2,
  "e": "ω = √(k/m): a larger mass lowers ω (slower oscillation); a stiffer spring (larger k) raises it.",
  "src": "guide"
 },
 {
  "id": "dy-011",
  "cat": "dynamics",
  "topic": "Galilean relativity",
  "diff": "medium",
  "t": "You walk forward at 5 km/h on a train doing 80 km/h. Your speed over the ground is:",
  "o": [
   "5 km/h, which is just your own walking speed",
   "80 km/h, simply the forward speed of the train",
   "85 km/h, since the velocities add together",
   "75 km/h, found by subtracting one from the other"
  ],
  "a": 2,
  "e": "The Galilean rule u′ = u + V₀: velocities add, giving 80 + 5 = 85 km/h relative to the ground.",
  "src": "guide"
 },
 {
  "id": "dy-012",
  "cat": "dynamics",
  "topic": "Galilean relativity",
  "diff": "hard",
  "t": "Which quantity is identical for two observers in different inertial frames?",
  "o": [
   "Velocity",
   "Position",
   "Displacement",
   "Acceleration"
  ],
  "a": 3,
  "e": "Differentiating u′ = u + V₀ gives a′ = a: acceleration (and so force) is the same, while position and velocity differ between frames.",
  "src": "guide"
 },
 {
  "id": "dy-013",
  "cat": "dynamics",
  "topic": "Fictitious forces",
  "diff": "hard",
  "t": "Fictitious forces such as the centrifugal force show up when:",
  "o": [
   "No net force at all acts on the body",
   "The reference frame moves at constant velocity",
   "The body involved has a very large mass",
   "The reference frame is itself accelerating"
  ],
  "a": 3,
  "e": "If V₀ or r₀ is time-dependent the frame accelerates, and extra (fictitious) forces must be added to make Newton's laws hold there.",
  "src": "guide"
 },
 {
  "id": "dy-014",
  "cat": "dynamics",
  "topic": "Momentum",
  "diff": "easy",
  "t": "The momentum of a moving object is defined as:",
  "o": [
   "mv",
   "½mv²",
   "ma",
   "mgh"
  ],
  "a": 0,
  "e": "Momentum p⃗ = mv⃗ (units kg·m/s). ½mv² is kinetic energy; ma is force; mgh is gravitational potential energy.",
  "src": "guide"
 },
 {
  "id": "en-001",
  "cat": "energy",
  "topic": "Work",
  "diff": "medium",
  "t": "A waiter carries a tray horizontally at steady height. The holding force does:",
  "o": [
   "Work equal to the tray's weight times distance",
   "A large amount of positive work",
   "Zero work, being perpendicular to the motion",
   "Negative work, since it opposes gravity"
  ],
  "a": 2,
  "e": "Work uses F·ds, the component along the motion. The upward holding force is perpendicular to the horizontal motion, so it does zero work.",
  "src": "guide"
 },
 {
  "id": "en-002",
  "cat": "energy",
  "topic": "Work",
  "diff": "easy",
  "t": "For a constant force at angle θ to a straight displacement d, the work is:",
  "o": [
   "F·d·sinθ",
   "F·d·tanθ",
   "F·d·cosθ",
   "F·d / cosθ"
  ],
  "a": 2,
  "e": "Only the component along the motion, F·cosθ, does work: W = |F|cosθ·d. At θ = 90° this is zero.",
  "src": "guide"
 },
 {
  "id": "en-003",
  "cat": "energy",
  "topic": "Units",
  "diff": "easy",
  "t": "The joule, the unit of work and energy, is the same as:",
  "o": [
   "1 N·s",
   "1 N·m",
   "1 kg·m/s",
   "1 N/m"
  ],
  "a": 1,
  "e": "Work is force times distance, so 1 J = 1 N·m = 1 kg·m²/s².",
  "src": "guide"
 },
 {
  "id": "en-004",
  "cat": "energy",
  "topic": "Kinetic energy",
  "diff": "medium",
  "t": "A car doubles its speed. Its kinetic energy then becomes:",
  "o": [
   "Twice as large as it was before",
   "Exactly the same as before",
   "Reduced to half of before",
   "Four times as large"
  ],
  "a": 3,
  "e": "E_kin = ½mv² depends on speed squared, so doubling v multiplies the energy by 2² = 4.",
  "src": "guide"
 },
 {
  "id": "en-005",
  "cat": "energy",
  "topic": "Potential energy",
  "diff": "medium",
  "t": "The change in potential energy is defined, in terms of work, as:",
  "o": [
   "ΔE_pot = W²",
   "ΔE_pot = +W",
   "ΔE_pot = −W",
   "ΔE_pot = ½W"
  ],
  "a": 2,
  "e": "Potential energy is the cost of placing an object in the field, so ΔE_pot = −W (the work done by the field).",
  "src": "guide"
 },
 {
  "id": "en-006",
  "cat": "energy",
  "topic": "Spring energy",
  "diff": "medium",
  "t": "A spring is stretched twice as far as before. Its stored energy becomes:",
  "o": [
   "Doubled",
   "Unchanged",
   "Halved",
   "Quadrupled"
  ],
  "a": 3,
  "e": "E_pot = ½k(Δx)² grows with the square of the stretch, so twice the stretch stores four times the energy.",
  "src": "guide"
 },
 {
  "id": "en-007",
  "cat": "energy",
  "topic": "Conservative forces",
  "diff": "hard",
  "t": "The defining property of a conservative force is that:",
  "o": [
   "Its work around any closed path is zero",
   "It can never do any negative work",
   "It stays constant in size everywhere",
   "It always points vertically downward"
  ],
  "a": 0,
  "e": "Round-trip work is zero, so work depends only on the endpoints, not the path. Gravity, the electric force and springs qualify.",
  "src": "guide"
 },
 {
  "id": "en-008",
  "cat": "energy",
  "topic": "Conservative forces",
  "diff": "medium",
  "t": "Which of these is NOT a conservative force?",
  "o": [
   "Gravity",
   "Friction",
   "The spring force",
   "The electrostatic force"
  ],
  "a": 1,
  "e": "Friction (and drag) dissipate energy as heat, so the work around a loop is not zero — they are non-conservative.",
  "src": "guide"
 },
 {
  "id": "en-009",
  "cat": "energy",
  "topic": "Conservation of energy",
  "diff": "medium",
  "t": "A ball is released from rest at height h. Ignoring air drag, its speed at the bottom is:",
  "o": [
   "√(2gh)",
   "gh",
   "√(gh)",
   "2gh"
  ],
  "a": 0,
  "e": "Setting mgh = ½mv² and cancelling m gives v = √(2gh); the mass and the shape of the slope don't matter.",
  "src": "guide"
 },
 {
  "id": "en-010",
  "cat": "energy",
  "topic": "Conservation of energy",
  "diff": "hard",
  "t": "Why is the energy-conservation method often easier than working with forces?",
  "o": [
   "It removes the need to know the mass",
   "It hands you the travel time for free",
   "It applies only to frictionless inclines",
   "It needs only the start and end states"
  ],
  "a": 3,
  "e": "Comparing energy at two moments skips the force-and-time integration — ideal when you want a speed or height rather than timing.",
  "src": "guide"
 },
 {
  "id": "en-011",
  "cat": "energy",
  "topic": "Work–energy theorem",
  "diff": "medium",
  "t": "The work–energy theorem says the net work done on a body equals its change in:",
  "o": [
   "Total energy",
   "Potential energy",
   "Momentum",
   "Kinetic energy"
  ],
  "a": 3,
  "e": "W = ΔE_kin: positive net work speeds an object up, negative net work slows it down.",
  "src": "guide"
 },
 {
  "id": "en-012",
  "cat": "energy",
  "topic": "Oscillator energy",
  "diff": "hard",
  "t": "As a frictionless spring oscillates, the kinetic and potential energies:",
  "o": [
   "Each remains separately constant in value",
   "Trade off, but their sum stays fixed",
   "Always add up to precisely zero",
   "Both grow steadily larger as time passes"
  ],
  "a": 1,
  "e": "Energy sloshes between motion (kinetic) and the spring (potential), but the total E_tot = ½mv₀² + ½kz₀² is conserved.",
  "src": "guide"
 },
 {
  "id": "mo-001",
  "cat": "momentum",
  "topic": "Conservation",
  "diff": "medium",
  "t": "The total momentum of a system is conserved exactly when:",
  "o": [
   "The kinetic energy is also conserved",
   "All the objects have equal masses",
   "The collision happens to be elastic",
   "No net external force acts on it"
  ],
  "a": 3,
  "e": "F_net = dP/dt, so zero net external force means P is constant — this holds for every collision, elastic or not.",
  "src": "guide"
 },
 {
  "id": "mo-002",
  "cat": "momentum",
  "topic": "Conservation vs energy",
  "diff": "hard",
  "t": "In a car crash where the cars crumple together, which statement is true?",
  "o": [
   "Momentum is conserved but kinetic energy is not",
   "Both momentum and kinetic energy are conserved",
   "Kinetic energy is conserved but momentum is not",
   "Neither momentum nor kinetic energy is conserved"
  ],
  "a": 0,
  "e": "Momentum is conserved in any collision with no external force; kinetic energy is lost to heat, sound and deformation, making it inelastic.",
  "src": "guide"
 },
 {
  "id": "mo-003",
  "cat": "momentum",
  "topic": "Recoil",
  "diff": "medium",
  "t": "A rifle is far heavier than its bullet. Its recoil speed compared to the bullet's is:",
  "o": [
   "Equal in size but opposite in direction",
   "Larger, in order to conserve energy",
   "Much smaller, due to its larger mass",
   "Zero, because the rifle is held firmly"
  ],
  "a": 2,
  "e": "From V_R = −(m_B/m_R)V_B the momenta are equal and opposite, so the heavy rifle recoils slowly while the light bullet flies fast.",
  "src": "guide"
 },
 {
  "id": "mo-004",
  "cat": "momentum",
  "topic": "Inelastic collision",
  "diff": "hard",
  "t": "A moving rail car couples to an identical stationary one. Their speed afterward is:",
  "o": [
   "Half the original speed",
   "The original speed",
   "A quarter of the original speed",
   "Twice the original speed"
  ],
  "a": 0,
  "e": "Momentum conservation with equal masses: mV = 2m·V′, so V′ = V/2 (and half the kinetic energy is lost).",
  "src": "guide"
 },
 {
  "id": "mo-005",
  "cat": "momentum",
  "topic": "Inelastic collision",
  "diff": "hard",
  "t": "When two identical cars couple (one initially still), how much kinetic energy is lost?",
  "o": [
   "Exactly half",
   "About a quarter",
   "None of it",
   "All of it"
  ],
  "a": 0,
  "e": "Before: ½mV². After: ½(2m)(V/2)² = ¼mV². Exactly half the kinetic energy is converted to heat, sound and deformation.",
  "src": "guide"
 },
 {
  "id": "mo-006",
  "cat": "momentum",
  "topic": "Elastic collision",
  "diff": "medium",
  "t": "What separates an elastic collision from an inelastic one?",
  "o": [
   "External force is absent only when elastic",
   "Momentum is conserved only when elastic",
   "The objects stick together when elastic",
   "Kinetic energy is conserved when elastic"
  ],
  "a": 3,
  "e": "Both conserve momentum; the elastic case additionally conserves kinetic energy. Sticking together is perfectly inelastic.",
  "src": "guide"
 },
 {
  "id": "mo-007",
  "cat": "momentum",
  "topic": "Elastic 1D",
  "diff": "hard",
  "t": "A ball elastically hits a stationary ball of equal mass head-on. Afterward:",
  "o": [
   "Both balls move off at half the speed",
   "The first continues and the second stays put",
   "The first stops and the second takes the speed",
   "Both balls bounce straight back"
  ],
  "a": 2,
  "e": "Equal-mass elastic collisions exchange velocities, so the incoming ball stops dead and the struck ball leaves with the original speed.",
  "src": "guide"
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
   "Both come to a stop",
   "Each double their speed"
  ],
  "a": 0,
  "e": "Solving momentum plus energy conservation for equal masses gives v₁′ = v₂ and v₂′ = v₁: a clean swap of velocities.",
  "src": "guide"
 },
 {
  "id": "mo-009",
  "cat": "momentum",
  "topic": "2D collisions",
  "diff": "hard",
  "t": "In a two-dimensional collision, momentum conservation is applied:",
  "o": [
   "Only to the total combined speed",
   "Separately along each coordinate axis",
   "Only to the faster of the objects",
   "Only along the initial line of motion"
  ],
  "a": 1,
  "e": "Momentum is a vector, so it is conserved component-by-component: the x-momenta balance and the y-momenta balance independently.",
  "src": "guide"
 },
 {
  "id": "mo-010",
  "cat": "momentum",
  "topic": "Impulse",
  "diff": "medium",
  "t": "Why do airbags and safety nets reduce injury during a sudden stop?",
  "o": [
   "They stretch out the stop, lowering the force",
   "They build the kinetic energy up gradually",
   "They turn the collision into an elastic one",
   "They cut down the total change in momentum"
  ],
  "a": 0,
  "e": "The momentum change is fixed, but spreading the stop over more distance/time reduces the average force (W = F·d), keeping it survivable.",
  "src": "guide"
 },
 {
  "id": "mo-011",
  "cat": "momentum",
  "topic": "Units",
  "diff": "easy",
  "t": "The SI units of momentum are:",
  "o": [
   "kg/(m·s)",
   "kg·m²/s",
   "kg·m/s",
   "kg·m/s²"
  ],
  "a": 2,
  "e": "p = mv has units kg·m/s. (kg·m/s² is the newton.)",
  "src": "guide"
 },
 {
  "id": "mo-012",
  "cat": "momentum",
  "topic": "Internal forces",
  "diff": "hard",
  "t": "During a collision the contact forces don't change the system's total momentum because:",
  "o": [
   "They are exactly zero during the whole contact",
   "They are over far too quickly to matter at all",
   "They act only on the lighter of the two bodies",
   "They are internal and cancel out (Newton 3)"
  ],
  "a": 3,
  "e": "By Newton's third law the two contact forces are equal and opposite, so the net internal force is zero and total momentum is unchanged.",
  "src": "guide"
 },
 {
  "id": "ro-001",
  "cat": "rotation",
  "topic": "Angular analogy",
  "diff": "easy",
  "t": "Angular velocity ω is the rotational analogue of which linear quantity?",
  "o": [
   "Acceleration",
   "Velocity",
   "Position",
   "Force"
  ],
  "a": 1,
  "e": "ω = dθ/dt mirrors v = dr/dt; angle plays the role of position, so ω is the analogue of velocity.",
  "src": "guide"
 },
 {
  "id": "ro-002",
  "cat": "rotation",
  "topic": "Angular analogy",
  "diff": "medium",
  "t": "The rotational analogue of force is:",
  "o": [
   "Angular velocity",
   "Angular momentum",
   "Moment of inertia",
   "Torque"
  ],
  "a": 3,
  "e": "Torque τ⃗ = dL⃗/dt = r⃗ × F⃗ plays the role of force; angular momentum is the analogue of momentum, and I of mass.",
  "src": "guide"
 },
 {
  "id": "ro-003",
  "cat": "rotation",
  "topic": "v = ωr",
  "diff": "medium",
  "t": "Two kids ride a merry-go-round, one near the centre, one at the rim. The rim child has:",
  "o": [
   "An identical linear speed v",
   "A smaller angular velocity ω",
   "A larger angular velocity ω",
   "A larger linear speed v = ωr"
  ],
  "a": 3,
  "e": "Both share the same ω, but v = ωr grows with distance from the axis, so the rim child moves faster.",
  "src": "guide"
 },
 {
  "id": "ro-004",
  "cat": "rotation",
  "topic": "Moment of inertia",
  "diff": "medium",
  "t": "The moment of inertia is the rotational analogue of:",
  "o": [
   "Force",
   "Mass",
   "Energy",
   "Velocity"
  ],
  "a": 1,
  "e": "I measures resistance to changes in spin, just as mass measures resistance to changes in motion. For a point mass, I = mr².",
  "src": "guide"
 },
 {
  "id": "ro-005",
  "cat": "rotation",
  "topic": "Moment of inertia",
  "diff": "hard",
  "t": "For a point mass, moving it farther from the axis affects its moment of inertia how?",
  "o": [
   "I grows with the square of the distance",
   "I grows in direct proportion to the distance",
   "I stays exactly the same",
   "I decreases as the distance grows"
  ],
  "a": 0,
  "e": "I = mr², so doubling the distance from the axis quadruples the moment of inertia.",
  "src": "guide"
 },
 {
  "id": "ro-006",
  "cat": "rotation",
  "topic": "Angular momentum",
  "diff": "medium",
  "t": "Angular momentum is defined by which expression?",
  "o": [
   "L⃗ = mv⃗",
   "L⃗ = ½Iω²",
   "L⃗ = Iα",
   "L⃗ = r⃗ × p⃗"
  ],
  "a": 3,
  "e": "L⃗ = r⃗ × p⃗, and for a rigid body this equals Iω. ½Iω² is rotational energy; Iα relates to torque.",
  "src": "guide"
 },
 {
  "id": "ro-007",
  "cat": "rotation",
  "topic": "Conservation",
  "diff": "hard",
  "t": "Angular momentum is conserved precisely when:",
  "o": [
   "No net external torque acts",
   "The kinetic energy is conserved",
   "The moment of inertia is fixed",
   "No net external force acts"
  ],
  "a": 0,
  "e": "Since τ⃗ = dL⃗/dt, zero net torque means L⃗ is constant. (Zero net force conserves linear momentum — a classic trap.)",
  "src": "guide"
 },
 {
  "id": "ro-008",
  "cat": "rotation",
  "topic": "Conservation",
  "diff": "hard",
  "t": "A spinning skater pulls their arms in and speeds up. This happens because:",
  "o": [
   "Their applied torque has suddenly increased a lot",
   "Their total angular momentum has increased",
   "Their moment of inertia drops, so ω rises",
   "Friction is quietly feeding in some extra energy"
  ],
  "a": 2,
  "e": "With no external torque, L = Iω is conserved. Pulling the arms in lowers I, so ω must rise to compensate.",
  "src": "guide"
 },
 {
  "id": "ro-009",
  "cat": "rotation",
  "topic": "Rotational energy",
  "diff": "medium",
  "t": "The rotational kinetic energy of a spinning body is:",
  "o": [
   "Iω",
   "Iα",
   "½mv²",
   "½Iω²"
  ],
  "a": 3,
  "e": "E_rot = ½Iω², the exact analogue of ½mv²; it can also be written as |L|²/2I.",
  "src": "guide"
 },
 {
  "id": "os-001",
  "cat": "oscillations",
  "topic": "SHM",
  "diff": "easy",
  "t": "The natural angular frequency of a mass–spring oscillator is:",
  "o": [
   "m/k",
   "√(m/k)",
   "√(k/m)",
   "k/m"
  ],
  "a": 2,
  "e": "ω₀ = √(k/m): a stiffer spring or a lighter mass oscillates faster.",
  "src": "guide"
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
   "At the turning points of maximum displacement",
   "Passing through the central equilibrium point"
  ],
  "a": 3,
  "e": "At the centre all the energy is kinetic (maximum speed); at the turning points it is all potential (momentarily at rest).",
  "src": "guide"
 },
 {
  "id": "os-003",
  "cat": "oscillations",
  "topic": "Damping",
  "diff": "medium",
  "t": "In the notes, the damping force is modelled as one that is:",
  "o": [
   "Always proportional to the acceleration",
   "Proportional to velocity, opposing motion",
   "Constant in both its size and direction",
   "Proportional to the displacement from rest"
  ],
  "a": 1,
  "e": "The damping force is F_d = −bv: proportional to velocity and always opposing the motion, bleeding energy away.",
  "src": "guide"
 },
 {
  "id": "os-004",
  "cat": "oscillations",
  "topic": "Damping regimes",
  "diff": "hard",
  "t": "An underdamped oscillator (b²/4m² < k/m) behaves in which way?",
  "o": [
   "It creeps slowly back to rest without oscillating",
   "It holds a perfectly constant amplitude forever",
   "Its amplitude keeps growing larger over time",
   "It oscillates with a steadily decaying amplitude"
  ],
  "a": 3,
  "e": "Light damping gives complex roots: the system still oscillates (at ω′) but inside a shrinking exponential envelope.",
  "src": "guide"
 },
 {
  "id": "os-005",
  "cat": "oscillations",
  "topic": "Damping regimes",
  "diff": "hard",
  "t": "What best characterises the overdamped case (b²/4m² > k/m)?",
  "o": [
   "Sustained resonance build-up",
   "Amplitude growing linearly in time",
   "A faster-than-usual oscillation",
   "A slow return to rest, no oscillation"
  ],
  "a": 3,
  "e": "With strong damping the roots are real and negative, so the system creeps back to equilibrium without oscillating.",
  "src": "guide"
 },
 {
  "id": "os-006",
  "cat": "oscillations",
  "topic": "Damped frequency",
  "diff": "medium",
  "t": "Compared with ω₀, the oscillation frequency ω′ of an underdamped system is:",
  "o": [
   "Identical",
   "Lower",
   "Zero",
   "Higher"
  ],
  "a": 1,
  "e": "ω′ = √(k/m − b²/4m²) is smaller than ω₀ = √(k/m): damping slows the oscillation slightly.",
  "src": "guide"
 },
 {
  "id": "os-007",
  "cat": "oscillations",
  "topic": "Shock absorbers",
  "diff": "medium",
  "t": "Car shock absorbers are tuned near critical damping so the body:",
  "o": [
   "Never moves at all no matter how big the bump",
   "Resonates gently with the rhythm of the road",
   "Settles fast without oscillating or wallowing",
   "Bounces up and down several times after a bump"
  ],
  "a": 2,
  "e": "Critical damping returns to rest as fast as possible without overshoot — neither bouncing (underdamped) nor sluggish (overdamped).",
  "src": "guide"
 },
 {
  "id": "os-008",
  "cat": "oscillations",
  "topic": "Driven oscillator",
  "diff": "hard",
  "t": "For a driven oscillator, the steady response grows largest when the driving frequency ω:",
  "o": [
   "Is held at exactly zero",
   "Sits well below the natural ω₀",
   "Sits well above the natural ω₀",
   "Matches the natural frequency ω₀"
  ],
  "a": 3,
  "e": "The response carries a factor 1/(ω₀² − ω²), which blows up as ω approaches ω₀ — that is resonance.",
  "src": "guide"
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
   "Decays away to zero fairly quickly after a while",
   "Cycles back and forth between two fixed values"
  ],
  "a": 1,
  "e": "Taking the limit ω → ω₀ gives a term ∝ t·sin(ω₀t): the amplitude grows steadily, so energy heads to infinity ('self-destructs').",
  "src": "guide"
 },
 {
  "id": "os-010",
  "cat": "oscillations",
  "topic": "Resonance",
  "diff": "medium",
  "t": "Pushing a child's swing to ever-greater heights works only if you push:",
  "o": [
   "In time with the swing's natural rhythm",
   "At completely random, unplanned moments",
   "As hard as you possibly can each time",
   "Only once every second or third swing"
  ],
  "a": 0,
  "e": "Matching the drive to the natural frequency (resonance) lets each push add energy in step, building the amplitude.",
  "src": "guide"
 },
 {
  "id": "os-011",
  "cat": "oscillations",
  "topic": "Resonance damage",
  "diff": "medium",
  "t": "Why does a real resonating system reach a large but finite amplitude, not infinite?",
  "o": [
   "The driving force eventually runs out",
   "Real damping caps the resonance peak",
   "The frequency ω₀ drifts over time",
   "Energy is simply not conserved"
  ],
  "a": 1,
  "e": "The unbounded growth is the ideal undamped result; any real damping limits the resonance peak to a finite height.",
  "src": "guide"
 },
 {
  "id": "os-012",
  "cat": "oscillations",
  "topic": "Energy conservation",
  "diff": "hard",
  "t": "The total energy of a frictionless oscillator stays constant because:",
  "o": [
   "The amplitude gradually decays",
   "The sin² and cos² terms sum to one",
   "The spring constant keeps changing",
   "The oscillating mass slowly varies"
  ],
  "a": 1,
  "e": "Adding the kinetic and potential energies, the time-dependent parts combine via sin² + cos² = 1, leaving a constant total.",
  "src": "guide"
 },
 {
  "id": "wa-001",
  "cat": "waves",
  "topic": "Wave types",
  "diff": "easy",
  "t": "In a transverse wave, the particles of the medium move:",
  "o": [
   "In small circles around the source",
   "Along the direction the wave travels",
   "Only ever at the wave's own speed",
   "At right angles to the wave's travel"
  ],
  "a": 3,
  "e": "Transverse: motion is perpendicular to travel (e.g. a string). Longitudinal waves (sound) move the medium along the travel direction.",
  "src": "guide"
 },
 {
  "id": "wa-002",
  "cat": "waves",
  "topic": "Wave types",
  "diff": "easy",
  "t": "Sound travelling through air is which kind of wave?",
  "o": [
   "Transverse",
   "Longitudinal",
   "Electromagnetic",
   "Standing"
  ],
  "a": 1,
  "e": "Sound is longitudinal: air is compressed and rarefied along the direction the wave travels.",
  "src": "guide"
 },
 {
  "id": "wa-003",
  "cat": "waves",
  "topic": "What waves carry",
  "diff": "medium",
  "t": "As a wave crosses a still pond, what actually travels across the pond?",
  "o": [
   "The body of water itself",
   "Energy, while the water bobs in place",
   "Both the water and the energy at once",
   "Nothing physical travels at all"
  ],
  "a": 1,
  "e": "A wave transports energy, not matter; each bit of water just oscillates about its rest position.",
  "src": "guide"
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
   "v = λ / f",
   "v = f / λ"
  ],
  "a": 0,
  "e": "One wavelength passes per period, so v = λ/T = λf.",
  "src": "guide"
 },
 {
  "id": "wa-005",
  "cat": "waves",
  "topic": "v = λf",
  "diff": "medium",
  "t": "A wave's speed is fixed by its medium. If its frequency rises, the wavelength must:",
  "o": [
   "Become zero",
   "Decrease",
   "Increase",
   "Stay the same"
  ],
  "a": 1,
  "e": "With v fixed and v = λf, raising f forces λ down so the product stays constant.",
  "src": "guide"
 },
 {
  "id": "wa-006",
  "cat": "waves",
  "topic": "Speed on a string",
  "diff": "hard",
  "t": "On a stretched string, the wave speed v = √(F/μ) increases when you:",
  "o": [
   "Loosen the string's tension",
   "Tighten the string further",
   "Make the string considerably longer",
   "Switch to a thicker, heavier string"
  ],
  "a": 1,
  "e": "Higher tension F raises the speed; larger mass-per-length μ lowers it. That is why thick (heavy) strings sound lower.",
  "src": "guide"
 },
 {
  "id": "wa-007",
  "cat": "waves",
  "topic": "Wave equation",
  "diff": "hard",
  "t": "The 1D wave equation relates the second time-derivative of displacement to:",
  "o": [
   "The first space-derivative of the displacement",
   "The wave's overall amplitude at that moment",
   "The second space-derivative, times v²",
   "The plain displacement value at that point"
  ],
  "a": 2,
  "e": "∂²u/∂t² = v²·∂²u/∂x²: the temporal curvature equals v² times the spatial curvature.",
  "src": "guide"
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
  "e": "ω = vk, which is just v = λf rewritten with k = 2π/λ and ω = 2π/T.",
  "src": "guide"
 },
 {
  "id": "wa-009",
  "cat": "waves",
  "topic": "Reflection",
  "diff": "medium",
  "t": "A pulse on a string reflects off a fixed end. The reflected pulse is:",
  "o": [
   "Doubled in its height",
   "Upright and otherwise unchanged",
   "Inverted, i.e. flipped upside-down",
   "Stopped dead at the wall"
  ],
  "a": 2,
  "e": "A fixed end inverts the pulse; a free end reflects it upright.",
  "src": "guide"
 },
 {
  "id": "wa-010",
  "cat": "waves",
  "topic": "Superposition",
  "diff": "medium",
  "t": "When two waves overlap on a string, the resulting displacement is:",
  "o": [
   "Always exactly zero",
   "The larger of the two waves",
   "The sum of the two displacements",
   "The product of the two waves"
  ],
  "a": 2,
  "e": "Because the wave equation is linear, displacements simply add (superposition), producing interference.",
  "src": "guide"
 },
 {
  "id": "wa-011",
  "cat": "waves",
  "topic": "Standing waves",
  "diff": "hard",
  "t": "On a guitar string fixed at both ends, only certain frequencies survive because:",
  "o": [
   "Friction quietly removes the others",
   "The string can vibrate only slowly",
   "Only whole half-wavelengths fit the ends",
   "The player deliberately selects them"
  ],
  "a": 2,
  "e": "The boundary condition k_n = nπ/L allows only a discrete ladder of standing waves, with f_n = n·v/2L.",
  "src": "guide"
 },
 {
  "id": "wa-012",
  "cat": "waves",
  "topic": "Standing waves",
  "diff": "medium",
  "t": "A node of a standing wave is a point that:",
  "o": [
   "Swings with the greatest amplitude",
   "Travels along with the wave",
   "Carries the highest speed",
   "Never moves from its rest position"
  ],
  "a": 3,
  "e": "Nodes are the fixed points where sin(k_n x) = 0, so the displacement is always zero there.",
  "src": "guide"
 },
 {
  "id": "wa-013",
  "cat": "waves",
  "topic": "Wave energy",
  "diff": "hard",
  "t": "How does the energy carried by a wave depend on its amplitude?",
  "o": [
   "In direct proportion to the amplitude",
   "Not at all — it is independent",
   "Inversely with the amplitude",
   "In proportion to the amplitude squared"
  ],
  "a": 3,
  "e": "Power and energy go as A², so doubling the amplitude carries four times the energy. (This becomes |Ψ|² in quantum mechanics.)",
  "src": "guide"
 },
 {
  "id": "ql-001",
  "cat": "qlight",
  "topic": "Black body",
  "diff": "easy",
  "t": "A black body is best described as an object that:",
  "o": [
   "Absorbs all radiation that hits it",
   "Absorbs only visible wavelengths",
   "Reflects every bit of light hitting it",
   "Emits no radiation whatsoever"
  ],
  "a": 0,
  "e": "An ideal black body absorbs all incident radiation; a small hole into a cavity is an excellent real approximation.",
  "src": "guide"
 },
 {
  "id": "ql-002",
  "cat": "qlight",
  "topic": "Wien's law",
  "diff": "medium",
  "t": "As a glowing object heats up, the peak of its emitted spectrum shifts toward:",
  "o": [
   "Shorter wavelengths, appearing bluer",
   "No shift at all in the peak",
   "Zero wavelength almost instantly",
   "Longer wavelengths, appearing redder"
  ],
  "a": 0,
  "e": "Wien's law λ_max = b/T: higher T means a shorter peak wavelength, so hot objects glow red, then white-blue.",
  "src": "guide"
 },
 {
  "id": "ql-003",
  "cat": "qlight",
  "topic": "Wien's law",
  "diff": "hard",
  "t": "If a star's absolute temperature doubles, its peak emission wavelength:",
  "o": [
   "Doubles",
   "Is unchanged",
   "Halves",
   "Quadruples"
  ],
  "a": 2,
  "e": "λ_max = b/T is inversely proportional to T, so doubling T halves the peak wavelength.",
  "src": "guide"
 },
 {
  "id": "ql-004",
  "cat": "qlight",
  "topic": "Bohr model",
  "diff": "medium",
  "t": "In the Bohr model, the allowed orbit radii grow with the quantum number n as:",
  "o": [
   "In proportion to √n",
   "In proportion to 1/n",
   "In proportion to n",
   "In proportion to n²"
  ],
  "a": 3,
  "e": "r_n = a₀n², where a₀ ≈ 0.0529 nm is the Bohr radius (the n = 1 orbit).",
  "src": "guide"
 },
 {
  "id": "ql-005",
  "cat": "qlight",
  "topic": "Energy levels",
  "diff": "hard",
  "t": "Hydrogen's energy levels E_n = −13.6/n² eV are negative. What does that sign mean?",
  "o": [
   "The energy value is imaginary",
   "The electron is bound to the atom",
   "The atom is fundamentally unstable",
   "The electron carries a negative mass"
  ],
  "a": 1,
  "e": "Negative energy means the electron is bound; E = 0 is a free electron, so freeing it costs energy.",
  "src": "guide"
 },
 {
  "id": "ql-006",
  "cat": "qlight",
  "topic": "Ionization",
  "diff": "medium",
  "t": "The ionization energy of hydrogen from its ground state is about:",
  "o": [
   "3.4 eV",
   "13.6 eV",
   "27.2 eV",
   "1.1 eV"
  ],
  "a": 1,
  "e": "Since E₁ = −13.6 eV and E∞ = 0, removing the electron costs |E₁| = 13.6 eV, matching experiment.",
  "src": "guide"
 },
 {
  "id": "ql-007",
  "cat": "qlight",
  "topic": "Spectral lines",
  "diff": "hard",
  "t": "An atom emits light only at sharp, specific wavelengths because:",
  "o": [
   "Only specific gaps between levels exist",
   "Electrons may hold any energy at all",
   "The nucleus vibrates at random",
   "Photons may carry any energy at all"
  ],
  "a": 0,
  "e": "Transitions occur between discrete levels, so hf = E_i − E_f takes only specific values — a line spectrum unique to each element.",
  "src": "guide"
 },
 {
  "id": "ql-008",
  "cat": "qlight",
  "topic": "Spectral series",
  "diff": "medium",
  "t": "In the Rydberg formula, transitions ending on n_f = 2 give which (visible) series?",
  "o": [
   "The Paschen series",
   "The Lyman series",
   "The Brackett series",
   "The Balmer series"
  ],
  "a": 3,
  "e": "Balmer (n_f = 2) lines are visible; Lyman (n_f = 1) is ultraviolet; Paschen and Brackett (n_f = 3, 4) are infrared.",
  "src": "guide"
 },
 {
  "id": "ql-009",
  "cat": "qlight",
  "topic": "de Broglie",
  "diff": "medium",
  "t": "The de Broglie wavelength of a particle is given by:",
  "o": [
   "λ = h / (m·v)",
   "λ = h·m·v",
   "λ = h / c",
   "λ = m·v / h"
  ],
  "a": 0,
  "e": "λ = h/(mv) = h/p: faster or heavier particles have shorter wavelengths.",
  "src": "guide"
 },
 {
  "id": "ql-010",
  "cat": "qlight",
  "topic": "de Broglie",
  "diff": "hard",
  "t": "Why don't we notice the wave nature of an everyday object such as a thrown ball?",
  "o": [
   "The surrounding air quickly absorbs the wave",
   "Gravity completely cancels the wave out",
   "Its de Broglie wavelength is far too small",
   "An ordinary ball simply has no wavelength at all"
  ],
  "a": 2,
  "e": "λ = h/(mv) is fantastically tiny for macroscopic masses, so wave effects are unobservable; for electrons λ is measurable.",
  "src": "guide"
 },
 {
  "id": "ql-011",
  "cat": "qlight",
  "topic": "Double slit",
  "diff": "hard",
  "t": "Electrons fired one at a time at a double slit still build an interference pattern, showing:",
  "o": [
   "The electrons collide with each other",
   "Electrons are strictly particles",
   "The detector must be faulty",
   "Each electron interferes with itself"
  ],
  "a": 3,
  "e": "Even single electrons interfere, so each is delocalized and effectively goes through both slits; where it lands is probabilistic.",
  "src": "guide"
 },
 {
  "id": "ql-012",
  "cat": "qlight",
  "topic": "Double slit",
  "diff": "medium",
  "t": "The bright fringes in the electron double-slit experiment occur where:",
  "o": [
   "d / sinθ = mλ",
   "d·tanθ = mλ",
   "d·cosθ = mλ",
   "d·sinθ = mλ"
  ],
  "a": 3,
  "e": "d·sinθ = mλ — exactly the classical condition for constructive interference of waves.",
  "src": "guide"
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
  "e": "It is a fundamental limit of nature, not a measurement flaw: pinning down position perfectly makes momentum completely uncertain.",
  "src": "guide"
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
   "Duality is limited to photons alone",
   "Both light and matter show both natures"
  ],
  "a": 3,
  "e": "Particles have wave properties and waves have particle properties; which you observe depends on the experiment.",
  "src": "guide"
 },
 {
  "id": "qm-001",
  "cat": "qm",
  "topic": "Wave function",
  "diff": "medium",
  "t": "In quantum mechanics, the wave function Ψ of a particle:",
  "o": [
   "Gives the exact path it will follow",
   "Completely specifies its quantum state",
   "Is equal to the particle's energy",
   "Is always a purely real number"
  ],
  "a": 1,
  "e": "Ψ holds everything knowable about the system; it is generally complex-valued and predicts probabilities, not exact paths.",
  "src": "guide"
 },
 {
  "id": "qm-002",
  "cat": "qm",
  "topic": "Probability density",
  "diff": "medium",
  "t": "The probability of finding a particle in a region is obtained from Ψ by taking:",
  "o": [
   "Ψ multiplied by the energy",
   "The derivative of Ψ there",
   "|Ψ|² integrated over the region",
   "The value of Ψ itself there"
  ],
  "a": 2,
  "e": "The probability density is ρ = |Ψ|², so P = ∫|Ψ|²dx over the region — the area under the |Ψ|² curve.",
  "src": "guide"
 },
 {
  "id": "qm-003",
  "cat": "qm",
  "topic": "Normalization",
  "diff": "medium",
  "t": "The condition ∫|Ψ|²dx = 1 over all space expresses the fact that:",
  "o": [
   "The particle has exactly unit mass",
   "The wave function is purely real",
   "The particle must be found somewhere",
   "The total energy is conserved"
  ],
  "a": 2,
  "e": "Total probability over all space is 1 because the particle exists somewhere with certainty.",
  "src": "guide"
 },
 {
  "id": "qm-004",
  "cat": "qm",
  "topic": "Operators",
  "diff": "hard",
  "t": "The momentum operator in position space is:",
  "o": [
   "p̂ = m·v",
   "p̂ = ℏ²/2m",
   "p̂ = x",
   "p̂ = −iℏ ∂/∂x"
  ],
  "a": 3,
  "e": "p̂_x = −iℏ ∂/∂x acts on Ψ, while the position operator is simply x̂ = x (multiply by x).",
  "src": "guide"
 },
 {
  "id": "qm-005",
  "cat": "qm",
  "topic": "Hermiticity",
  "diff": "hard",
  "t": "Observables are Hermitian operators because Hermiticity guarantees that:",
  "o": [
   "The operator is simple to invert",
   "The measured values come out real",
   "The operator commutes with all others",
   "The wave function stays normalized"
  ],
  "a": 1,
  "e": "Measurements yield real numbers, and Hermitian operators (Â† = Â) have real expectation values, so observables must be Hermitian.",
  "src": "guide"
 },
 {
  "id": "qm-006",
  "cat": "qm",
  "topic": "Linearity",
  "diff": "medium",
  "t": "An operator  is linear if, for any states Ψ, φ and constants a, b:",
  "o": [
   "Â(aΨ + bφ) = a·ÂΨ + b·Âφ",
   "Â(Ψ) = Ψ in all cases",
   "Â(Ψ·φ) = ÂΨ · Âφ",
   "ÂΨ = Ψ + a always"
  ],
  "a": 0,
  "e": "Linearity means the operator distributes over sums and pulls out constants, which preserves superposition.",
  "src": "guide"
 },
 {
  "id": "qm-007",
  "cat": "qm",
  "topic": "Expectation value",
  "diff": "medium",
  "t": "An expectation value ⟨Â⟩ in quantum mechanics represents:",
  "o": [
   "The average over many measurements",
   "The single value always measured",
   "The largest result that is possible",
   "The uncertainty of the measurement"
  ],
  "a": 0,
  "e": "⟨Â⟩ = ∫Ψ*ÂΨ dx is the long-run average of many measurements on identically prepared systems — like a die's average of 3.5.",
  "src": "guide"
 },
 {
  "id": "qm-008",
  "cat": "qm",
  "topic": "Commutators",
  "diff": "hard",
  "t": "Two observables can be known together to arbitrary precision when their commutator is:",
  "o": [
   "Equal to zero",
   "As large as possible",
   "A negative number",
   "Equal to iℏ"
  ],
  "a": 0,
  "e": "[Â,B̂] = 0 means the operators commute (order doesn't matter), so the quantities are compatible and jointly measurable.",
  "src": "guide"
 },
 {
  "id": "qm-009",
  "cat": "qm",
  "topic": "Commutators",
  "diff": "hard",
  "t": "The canonical commutator of position and momentum is:",
  "o": [
   "[x̂, p̂] = 0",
   "[x̂, p̂] = 1",
   "[x̂, p̂] = ℏ/2",
   "[x̂, p̂] = iℏ"
  ],
  "a": 3,
  "e": "[x̂, p̂_x] = iℏ. Being non-zero, it makes position and momentum incompatible.",
  "src": "guide"
 },
 {
  "id": "qm-010",
  "cat": "qm",
  "topic": "Origin of uncertainty",
  "diff": "hard",
  "t": "In the operator formalism, the uncertainty principle Δx·Δp ≥ ℏ/2 arises because:",
  "o": [
   "The wave function Ψ is normalized",
   "A measurement always disturbs the particle",
   "Energy in the atom is quantized",
   "Position and momentum operators don't commute"
  ],
  "a": 3,
  "e": "The general bound ΔA·ΔB ≥ ½|⟨[Â,B̂]⟩| with [x̂,p̂] = iℏ gives Δx·Δp ≥ ℏ/2 — uncertainty comes from non-commuting operators.",
  "src": "guide"
 },
 {
  "id": "f-013",
  "cat": "foundations",
  "topic": "Speed calc",
  "diff": "easy",
  "t": "A cyclist covers 150 m in 10 s at steady speed. The average speed is:",
  "o": [
   "1.5 m/s",
   "150 m/s",
   "30 m/s",
   "15 m/s"
  ],
  "a": 3,
  "e": "Average speed = distance / time = 150 m ÷ 10 s = 15 m/s.",
  "src": "guide"
 },
 {
  "id": "f-014",
  "cat": "foundations",
  "topic": "Free fall",
  "diff": "medium",
  "t": "A stone is dropped from rest. Taking g = 9.8 m/s², its speed after 3.0 s is about:",
  "o": [
   "9.8 m/s",
   "44 m/s",
   "15 m/s",
   "29 m/s"
  ],
  "a": 3,
  "e": "From rest, v = g·t = 9.8 × 3.0 ≈ 29 m/s. (44 m is the distance, not the speed.)",
  "src": "guide"
 },
 {
  "id": "f-015",
  "cat": "foundations",
  "topic": "Unit conversion",
  "diff": "medium",
  "t": "Convert 72 km/h to metres per second:",
  "o": [
   "200 m/s",
   "26 m/s",
   "20 m/s",
   "7.2 m/s"
  ],
  "a": 2,
  "e": "Divide by 3.6: 72 ÷ 3.6 = 20 m/s.",
  "src": "guide"
 },
 {
  "id": "f-016",
  "cat": "foundations",
  "topic": "Constant acceleration",
  "diff": "medium",
  "t": "A car accelerates uniformly from rest at 4.0 m/s². Its speed after 5.0 s is:",
  "o": [
   "20 m/s",
   "10 m/s",
   "40 m/s",
   "9.0 m/s"
  ],
  "a": 0,
  "e": "v = a·t = 4.0 × 5.0 = 20 m/s (starting from rest).",
  "src": "guide"
 },
 {
  "id": "f-017",
  "cat": "foundations",
  "topic": "Average velocity",
  "diff": "hard",
  "t": "An object moves +8 m in the first 2 s and −2 m in the next 2 s. Its average velocity over the 4 s is:",
  "o": [
   "1.5 m/s",
   "2.5 m/s",
   "0 m/s",
   "5.0 m/s"
  ],
  "a": 0,
  "e": "Average velocity uses net displacement: (8 − 2) m ÷ 4 s = 6/4 = 1.5 m/s.",
  "src": "guide"
 },
 {
  "id": "f-018",
  "cat": "foundations",
  "topic": "Graphs",
  "diff": "medium",
  "t": "On a velocity–time graph, the area under the curve represents the:",
  "o": [
   "instantaneous speed",
   "acceleration",
   "displacement",
   "average velocity"
  ],
  "a": 2,
  "e": "Area = velocity × time = displacement. The slope (not area) would give acceleration.",
  "src": "guide"
 },
 {
  "id": "dy-015",
  "cat": "dynamics",
  "topic": "F = ma",
  "diff": "easy",
  "t": "What net force gives a 10 kg mass an acceleration of 3.0 m/s²?",
  "o": [
   "3.3 N",
   "3.0 N",
   "30 N",
   "13 N"
  ],
  "a": 2,
  "e": "F = m·a = 10 × 3.0 = 30 N.",
  "src": "guide"
 },
 {
  "id": "dy-016",
  "cat": "dynamics",
  "topic": "Weight",
  "diff": "medium",
  "t": "The weight of a 5.0 kg object near Earth's surface (g = 9.8 m/s²) is about:",
  "o": [
   "5.0 N",
   "0.51 N",
   "9.8 N",
   "49 N"
  ],
  "a": 3,
  "e": "Weight = m·g = 5.0 × 9.8 = 49 N. (Mass is 5.0 kg; weight is a force.)",
  "src": "guide"
 },
 {
  "id": "dy-017",
  "cat": "dynamics",
  "topic": "F = ma",
  "diff": "medium",
  "t": "A 1500 kg car accelerates at 2.0 m/s². The net driving force is:",
  "o": [
   "750 N",
   "3.0 N",
   "3000 N",
   "1500 N"
  ],
  "a": 2,
  "e": "F = m·a = 1500 × 2.0 = 3000 N.",
  "src": "guide"
 },
 {
  "id": "dy-018",
  "cat": "dynamics",
  "topic": "Terminal velocity",
  "diff": "hard",
  "t": "A constant 80 N force drives an object against drag F = −cv with c = 0.40 kg/s. The terminal speed is:",
  "o": [
   "80 m/s",
   "200 m/s",
   "32 m/s",
   "0.005 m/s"
  ],
  "a": 1,
  "e": "At terminal speed drag balances the drive: v = F/c = 80 ÷ 0.40 = 200 m/s.",
  "src": "guide"
 },
 {
  "id": "dy-019",
  "cat": "dynamics",
  "topic": "Net force",
  "diff": "medium",
  "t": "A 2.0 kg object feels 10 N to the right and 4.0 N to the left. Its acceleration is:",
  "o": [
   "7.0 m/s² right",
   "3.0 m/s² right",
   "2.0 m/s² right",
   "5.0 m/s² right"
  ],
  "a": 1,
  "e": "Net force = 10 − 4 = 6 N; a = F/m = 6 ÷ 2.0 = 3.0 m/s².",
  "src": "guide"
 },
 {
  "id": "dy-020",
  "cat": "dynamics",
  "topic": "2nd law",
  "diff": "medium",
  "t": "Doubling the net force on a fixed mass changes its acceleration how?",
  "o": [
   "It halves",
   "It quadruples",
   "It is unchanged",
   "It doubles"
  ],
  "a": 3,
  "e": "a = F/m, so with m fixed, a is proportional to F: double F → double a.",
  "src": "guide"
 },
 {
  "id": "dy-021",
  "cat": "dynamics",
  "topic": "Mass vs weight",
  "diff": "hard",
  "t": "An astronaut weighs 588 N on Earth (g = 9.8 m/s²). Their mass is:",
  "o": [
   "6.0 kg",
   "588 kg",
   "5760 kg",
   "60 kg"
  ],
  "a": 3,
  "e": "Mass = weight / g = 588 ÷ 9.8 = 60 kg (and is the same everywhere).",
  "src": "guide"
 },
 {
  "id": "dy-022",
  "cat": "dynamics",
  "topic": "Mass vs weight",
  "diff": "medium",
  "t": "Taken to the Moon (g ≈ 1.6 m/s²), an object's mass and weight:",
  "o": [
   "mass is unchanged, weight is smaller",
   "mass is smaller, weight unchanged",
   "both are unchanged",
   "both are smaller"
  ],
  "a": 0,
  "e": "Mass is an intrinsic amount of matter (unchanged); weight = mg drops because g is smaller.",
  "src": "guide"
 },
 {
  "id": "en-013",
  "cat": "energy",
  "topic": "Kinetic energy",
  "diff": "easy",
  "t": "The kinetic energy of a 2.0 kg ball moving at 3.0 m/s is:",
  "o": [
   "18 J",
   "6.0 J",
   "3.0 J",
   "9.0 J"
  ],
  "a": 3,
  "e": "E = ½mv² = ½ × 2.0 × 3.0² = ½ × 2.0 × 9 = 9.0 J.",
  "src": "guide"
 },
 {
  "id": "en-014",
  "cat": "energy",
  "topic": "Potential energy",
  "diff": "medium",
  "t": "How much potential energy does a 2.0 kg book gain when lifted 1.5 m? (g = 9.8 m/s²)",
  "o": [
   "15 J",
   "20 J",
   "29 J",
   "3.0 J"
  ],
  "a": 2,
  "e": "ΔE_pot = mgh = 2.0 × 9.8 × 1.5 ≈ 29 J.",
  "src": "guide"
 },
 {
  "id": "en-015",
  "cat": "energy",
  "topic": "Kinetic energy",
  "diff": "medium",
  "t": "A 1000 kg car travelling at 20 m/s has kinetic energy:",
  "o": [
   "100 kJ",
   "400 kJ",
   "20 kJ",
   "200 kJ"
  ],
  "a": 3,
  "e": "E = ½mv² = ½ × 1000 × 400 = 200 000 J = 200 kJ.",
  "src": "guide"
 },
 {
  "id": "en-016",
  "cat": "energy",
  "topic": "Conservation",
  "diff": "medium",
  "t": "A ball dropped from 20 m hits the ground at about (g = 9.8, ignoring air):",
  "o": [
   "40 m/s",
   "14 m/s",
   "31 m/s",
   "20 m/s"
  ],
  "a": 3,
  "e": "v = √(2gh) = √(2 × 9.8 × 20) = √392 ≈ 19.8 ≈ 20 m/s.",
  "src": "guide"
 },
 {
  "id": "en-017",
  "cat": "energy",
  "topic": "Work",
  "diff": "medium",
  "t": "How much work lifts a 10 kg box 2.0 m at steady speed? (g = 9.8 m/s²)",
  "o": [
   "2.0 J",
   "20 J",
   "98 J",
   "196 J"
  ],
  "a": 3,
  "e": "W = mgh = 10 × 9.8 × 2.0 = 196 J (work against gravity).",
  "src": "guide"
 },
 {
  "id": "en-018",
  "cat": "energy",
  "topic": "Conservation",
  "diff": "hard",
  "t": "A ball is thrown straight up at 10 m/s. It rises to a height of about (g = 9.8):",
  "o": [
   "2.5 m",
   "5.1 m",
   "10 m",
   "1.0 m"
  ],
  "a": 1,
  "e": "½mv² = mgh → h = v²/2g = 100 ÷ 19.6 ≈ 5.1 m.",
  "src": "guide"
 },
 {
  "id": "en-019",
  "cat": "energy",
  "topic": "Kinetic energy",
  "diff": "medium",
  "t": "If a car's speed triples, its kinetic energy becomes:",
  "o": [
   "unchanged",
   "9 times as large",
   "3 times as large",
   "6 times as large"
  ],
  "a": 1,
  "e": "E ∝ v², so ×3 speed gives ×3² = ×9 energy.",
  "src": "guide"
 },
 {
  "id": "en-020",
  "cat": "energy",
  "topic": "Work",
  "diff": "easy",
  "t": "A force does the most work on a moving object when it points:",
  "o": [
   "at right angles to motion",
   "along the direction of motion",
   "opposite to the motion",
   "at 45° to the motion"
  ],
  "a": 1,
  "e": "W = F·d·cosθ is largest at θ = 0 (force along the motion); zero at 90°.",
  "src": "guide"
 },
 {
  "id": "mo-013",
  "cat": "momentum",
  "topic": "Momentum calc",
  "diff": "easy",
  "t": "The momentum of a 3.0 kg object moving at 4.0 m/s is:",
  "o": [
   "24 kg·m/s",
   "12 kg·m/s",
   "7.0 kg·m/s",
   "1.3 kg·m/s"
  ],
  "a": 1,
  "e": "p = m·v = 3.0 × 4.0 = 12 kg·m/s.",
  "src": "guide"
 },
 {
  "id": "mo-014",
  "cat": "momentum",
  "topic": "Inelastic",
  "diff": "medium",
  "t": "A 2.0 kg cart at 5.0 m/s hits and sticks to a 3.0 kg cart at rest. Their common speed is:",
  "o": [
   "5.0 m/s",
   "1.0 m/s",
   "2.5 m/s",
   "2.0 m/s"
  ],
  "a": 3,
  "e": "Momentum: (2.0 × 5.0) = (2.0 + 3.0)·v' → v' = 10 ÷ 5 = 2.0 m/s.",
  "src": "guide"
 },
 {
  "id": "mo-015",
  "cat": "momentum",
  "topic": "Impulse",
  "diff": "medium",
  "t": "A 0.10 kg ball hits a wall at 5.0 m/s and bounces straight back at 5.0 m/s. Its momentum change has magnitude:",
  "o": [
   "0.50 kg·m/s",
   "1.0 kg·m/s",
   "0.25 kg·m/s",
   "0 kg·m/s"
  ],
  "a": 1,
  "e": "Δp = m(v_f − v_i) = 0.10(−5 − 5) = −1.0; magnitude 1.0 kg·m/s. (Reversal doubles it.)",
  "src": "guide"
 },
 {
  "id": "mo-016",
  "cat": "momentum",
  "topic": "Recoil",
  "diff": "hard",
  "t": "A 5.0 kg rifle fires a 10 g (0.010 kg) bullet at 500 m/s. The rifle's recoil speed is:",
  "o": [
   "5.0 m/s",
   "0.50 m/s",
   "1.0 m/s",
   "2.0 m/s"
  ],
  "a": 2,
  "e": "V_R = (m_B/m_R)·v_B = (0.010 ÷ 5.0) × 500 = 1.0 m/s (backwards).",
  "src": "guide"
 },
 {
  "id": "mo-017",
  "cat": "momentum",
  "topic": "Vector momentum",
  "diff": "medium",
  "t": "A 1500 kg car at +10 m/s and a 1000 kg car at −15 m/s. The total momentum is:",
  "o": [
   "15 000 kg·m/s",
   "−5000 kg·m/s",
   "0 kg·m/s",
   "30 000 kg·m/s"
  ],
  "a": 2,
  "e": "P = 1500(+10) + 1000(−15) = 15 000 − 15 000 = 0.",
  "src": "guide"
 },
 {
  "id": "mo-018",
  "cat": "momentum",
  "topic": "Inelastic",
  "diff": "medium",
  "t": "In a perfectly inelastic collision (objects stick together):",
  "o": [
   "neither momentum nor kinetic energy is conserved",
   "momentum is conserved but the most kinetic energy is lost",
   "kinetic energy is conserved but momentum is not",
   "both momentum and kinetic energy are conserved"
  ],
  "a": 1,
  "e": "Momentum is always conserved with no external force; sticking together loses the maximum possible kinetic energy.",
  "src": "guide"
 },
 {
  "id": "mo-019",
  "cat": "momentum",
  "topic": "Elastic 1D",
  "diff": "hard",
  "t": "An elastic head-on collision: a 4.0 m/s ball strikes an identical stationary ball. Afterward their speeds are:",
  "o": [
   "0 and 4.0 m/s",
   "2.0 and 2.0 m/s",
   "4.0 and 4.0 m/s",
   "−4.0 and 8.0 m/s"
  ],
  "a": 0,
  "e": "Equal masses exchange velocities, so the incoming ball stops and the other moves off at 4.0 m/s.",
  "src": "guide"
 },
 {
  "id": "mo-020",
  "cat": "momentum",
  "topic": "Vector momentum",
  "diff": "medium",
  "t": "A 0.50 kg ball moves at 6.0 m/s toward a stationary 1.5 kg ball. The system's total momentum is:",
  "o": [
   "1.0 kg·m/s",
   "12 kg·m/s",
   "9.0 kg·m/s",
   "3.0 kg·m/s"
  ],
  "a": 3,
  "e": "Only the moving ball has momentum: p = 0.50 × 6.0 = 3.0 kg·m/s.",
  "src": "guide"
 },
 {
  "id": "ro-010",
  "cat": "rotation",
  "topic": "v = ωr",
  "diff": "easy",
  "t": "A point 0.50 m from the axis rotates at ω = 4.0 rad/s. Its linear speed is:",
  "o": [
   "4.0 m/s",
   "8.0 m/s",
   "2.0 m/s",
   "0.50 m/s"
  ],
  "a": 2,
  "e": "v = ω·r = 4.0 × 0.50 = 2.0 m/s.",
  "src": "guide"
 },
 {
  "id": "ro-011",
  "cat": "rotation",
  "topic": "Moment of inertia",
  "diff": "medium",
  "t": "The moment of inertia of a 2.0 kg point mass 3.0 m from the axis is:",
  "o": [
   "12 kg·m²",
   "6.0 kg·m²",
   "18 kg·m²",
   "36 kg·m²"
  ],
  "a": 2,
  "e": "I = m·r² = 2.0 × 3.0² = 2.0 × 9 = 18 kg·m².",
  "src": "guide"
 },
 {
  "id": "ro-012",
  "cat": "rotation",
  "topic": "Rotational energy",
  "diff": "medium",
  "t": "A wheel with I = 0.20 kg·m² spins at ω = 10 rad/s. Its rotational kinetic energy is:",
  "o": [
   "20 J",
   "10 J",
   "1.0 J",
   "2.0 J"
  ],
  "a": 1,
  "e": "E = ½Iω² = ½ × 0.20 × 10² = ½ × 0.20 × 100 = 10 J.",
  "src": "guide"
 },
 {
  "id": "ro-013",
  "cat": "rotation",
  "topic": "Conservation",
  "diff": "hard",
  "t": "A skater with I = 4.0 kg·m² spins at 2.0 rad/s, then pulls in to I = 2.0 kg·m². Her new angular velocity is:",
  "o": [
   "2.0 rad/s",
   "8.0 rad/s",
   "4.0 rad/s",
   "1.0 rad/s"
  ],
  "a": 2,
  "e": "L = Iω is conserved: 4.0 × 2.0 = 2.0 × ω' → ω' = 8 ÷ 2 = 4.0 rad/s.",
  "src": "guide"
 },
 {
  "id": "ro-014",
  "cat": "rotation",
  "topic": "Conservation",
  "diff": "medium",
  "t": "Angular momentum L = Iω is conserved whenever there is no net external:",
  "o": [
   "mass",
   "torque",
   "force",
   "velocity"
  ],
  "a": 1,
  "e": "Since τ = dL/dt, zero net torque keeps L constant. (Zero net force conserves linear momentum.)",
  "src": "guide"
 },
 {
  "id": "os-013",
  "cat": "oscillations",
  "topic": "Frequency calc",
  "diff": "medium",
  "t": "A spring oscillator with k = 100 N/m and m = 4.0 kg has angular frequency:",
  "o": [
   "10 rad/s",
   "25 rad/s",
   "5.0 rad/s",
   "0.40 rad/s"
  ],
  "a": 2,
  "e": "ω = √(k/m) = √(100/4.0) = √25 = 5.0 rad/s.",
  "src": "guide"
 },
 {
  "id": "os-014",
  "cat": "oscillations",
  "topic": "Period",
  "diff": "medium",
  "t": "An oscillator with ω = 2π rad/s has a period of:",
  "o": [
   "6.3 s",
   "0.50 s",
   "1.0 s",
   "2.0 s"
  ],
  "a": 2,
  "e": "T = 2π/ω = 2π ÷ 2π = 1.0 s.",
  "src": "guide"
 },
 {
  "id": "os-015",
  "cat": "oscillations",
  "topic": "Frequency",
  "diff": "easy",
  "t": "An oscillation completes 20 cycles in 5.0 s. Its frequency is:",
  "o": [
   "0.25 Hz",
   "4.0 Hz",
   "100 Hz",
   "20 Hz"
  ],
  "a": 1,
  "e": "f = cycles / time = 20 ÷ 5.0 = 4.0 Hz.",
  "src": "guide"
 },
 {
  "id": "os-016",
  "cat": "oscillations",
  "topic": "SHM scaling",
  "diff": "hard",
  "t": "To double the natural frequency of a mass–spring system, the spring constant k must be:",
  "o": [
   "doubled",
   "quadrupled",
   "halved",
   "unchanged"
  ],
  "a": 1,
  "e": "ω = √(k/m) ∝ √k, so doubling ω needs k × 2² = 4× stiffer.",
  "src": "guide"
 },
 {
  "id": "os-017",
  "cat": "oscillations",
  "topic": "SHM scaling",
  "diff": "medium",
  "t": "Increasing the mass on a spring (k fixed) makes the oscillation:",
  "o": [
   "stop completely",
   "slower, with a lower frequency",
   "exactly the same",
   "faster, with a higher frequency"
  ],
  "a": 1,
  "e": "ω = √(k/m) decreases as m grows, so the oscillation slows down.",
  "src": "guide"
 },
 {
  "id": "os-018",
  "cat": "oscillations",
  "topic": "Period/frequency",
  "diff": "hard",
  "t": "An oscillator has period T = 0.50 s. Its frequency and angular frequency are:",
  "o": [
   "f = 0.5 Hz, ω ≈ 3.1 rad/s",
   "f = 2.0 Hz, ω ≈ 4.0 rad/s",
   "f = 4.0 Hz, ω ≈ 25 rad/s",
   "f = 2.0 Hz, ω ≈ 12.6 rad/s"
  ],
  "a": 3,
  "e": "f = 1/T = 2.0 Hz; ω = 2πf = 2π × 2.0 ≈ 12.6 rad/s.",
  "src": "guide"
 },
 {
  "id": "os-019",
  "cat": "oscillations",
  "topic": "Resonance",
  "diff": "medium",
  "t": "A structure is most at risk of large oscillations when a periodic force matches its:",
  "o": [
   "damping coefficient",
   "maximum amplitude",
   "natural frequency",
   "total mass"
  ],
  "a": 2,
  "e": "Resonance occurs when the driving frequency equals the natural frequency ω₀, building amplitude.",
  "src": "guide"
 },
 {
  "id": "wa-014",
  "cat": "waves",
  "topic": "v = λf",
  "diff": "easy",
  "t": "A wave has wavelength 2.0 m and frequency 50 Hz. Its speed is:",
  "o": [
   "52 m/s",
   "100 m/s",
   "0.04 m/s",
   "25 m/s"
  ],
  "a": 1,
  "e": "v = λ·f = 2.0 × 50 = 100 m/s.",
  "src": "guide"
 },
 {
  "id": "wa-015",
  "cat": "waves",
  "topic": "Light",
  "diff": "medium",
  "t": "Light (c = 3×10⁸ m/s) of frequency 5×10¹⁴ Hz has a wavelength of:",
  "o": [
   "60 nm",
   "150 nm",
   "600 nm",
   "500 nm"
  ],
  "a": 2,
  "e": "λ = c/f = 3×10⁸ ÷ 5×10¹⁴ = 6×10⁻⁷ m = 600 nm.",
  "src": "guide"
 },
 {
  "id": "wa-016",
  "cat": "waves",
  "topic": "Standing waves",
  "diff": "medium",
  "t": "A string fixed at both ends (L = 1.0 m) carries waves at 200 m/s. Its fundamental frequency is:",
  "o": [
   "50 Hz",
   "100 Hz",
   "200 Hz",
   "400 Hz"
  ],
  "a": 1,
  "e": "f₁ = v/2L = 200 ÷ 2.0 = 100 Hz.",
  "src": "guide"
 },
 {
  "id": "wa-017",
  "cat": "waves",
  "topic": "Harmonics",
  "diff": "hard",
  "t": "For that same string (L = 1.0 m, v = 200 m/s), the third harmonic (n = 3) has frequency:",
  "o": [
   "100 Hz",
   "300 Hz",
   "150 Hz",
   "600 Hz"
  ],
  "a": 1,
  "e": "fₙ = n·v/2L = 3 × 100 = 300 Hz.",
  "src": "guide"
 },
 {
  "id": "wa-018",
  "cat": "waves",
  "topic": "Period",
  "diff": "medium",
  "t": "A wave with period T = 0.020 s has a frequency of:",
  "o": [
   "20 Hz",
   "50 Hz",
   "0.02 Hz",
   "5.0 Hz"
  ],
  "a": 1,
  "e": "f = 1/T = 1 ÷ 0.020 = 50 Hz.",
  "src": "guide"
 },
 {
  "id": "wa-019",
  "cat": "waves",
  "topic": "v = λf",
  "diff": "medium",
  "t": "A wave speeds up entering a new medium while its frequency stays fixed. Its wavelength:",
  "o": [
   "increases",
   "stays the same",
   "drops to zero",
   "decreases"
  ],
  "a": 0,
  "e": "v = λf with f fixed: if v rises, λ must rise too.",
  "src": "guide"
 },
 {
  "id": "wa-020",
  "cat": "waves",
  "topic": "Wave energy",
  "diff": "hard",
  "t": "Doubling a wave's amplitude changes the energy it carries by a factor of:",
  "o": [
   "1 (unchanged)",
   "4",
   "8",
   "2"
  ],
  "a": 1,
  "e": "Wave energy ∝ amplitude², so ×2 amplitude gives ×4 energy.",
  "src": "guide"
 },
 {
  "id": "ql-015",
  "cat": "qlight",
  "topic": "Wien's law",
  "diff": "medium",
  "t": "An object at room temperature (T ≈ 290 K) emits most strongly near (b = 2.9×10⁻³ m·K):",
  "o": [
   "0.5 μm (visible)",
   "10 μm (infrared)",
   "1 nm",
   "100 μm"
  ],
  "a": 1,
  "e": "λ_max = b/T = 2.9×10⁻³ ÷ 290 = 1.0×10⁻⁵ m = 10 μm — infrared, so invisible.",
  "src": "guide"
 },
 {
  "id": "ql-016",
  "cat": "qlight",
  "topic": "Wien's law",
  "diff": "hard",
  "t": "A star's spectrum peaks at 290 nm. Its surface temperature is about (b = 2.9×10⁻³ m·K):",
  "o": [
   "5800 K",
   "10 000 K",
   "290 K",
   "1000 K"
  ],
  "a": 1,
  "e": "T = b/λ_max = 2.9×10⁻³ ÷ 290×10⁻⁹ = 1.0×10⁴ K.",
  "src": "guide"
 },
 {
  "id": "ql-017",
  "cat": "qlight",
  "topic": "Energy levels",
  "diff": "medium",
  "t": "The energy of the n = 2 level of hydrogen (E₁ = −13.6 eV) is:",
  "o": [
   "−13.6 eV",
   "−6.8 eV",
   "−1.5 eV",
   "−3.4 eV"
  ],
  "a": 3,
  "e": "Eₙ = −13.6/n² = −13.6 ÷ 4 = −3.4 eV.",
  "src": "guide"
 },
 {
  "id": "ql-018",
  "cat": "qlight",
  "topic": "Energy levels",
  "diff": "hard",
  "t": "The energy of the n = 3 level of hydrogen is:",
  "o": [
   "−3.40 eV",
   "−1.51 eV",
   "−4.53 eV",
   "−13.6 eV"
  ],
  "a": 1,
  "e": "Eₙ = −13.6/n² = −13.6 ÷ 9 ≈ −1.51 eV.",
  "src": "guide"
 },
 {
  "id": "ql-019",
  "cat": "qlight",
  "topic": "Photon energy",
  "diff": "hard",
  "t": "An electron drops from n = 2 to n = 1 in hydrogen. The emitted photon's energy is:",
  "o": [
   "13.6 eV",
   "3.4 eV",
   "1.9 eV",
   "10.2 eV"
  ],
  "a": 3,
  "e": "hf = E₂ − E₁ = (−3.4) − (−13.6) = 10.2 eV.",
  "src": "guide"
 },
 {
  "id": "ql-020",
  "cat": "qlight",
  "topic": "Black body",
  "diff": "medium",
  "t": "As a black body gets hotter, its total emitted power and its peak wavelength:",
  "o": [
   "power rises and the peak shifts longer",
   "power rises and the peak shifts shorter",
   "power falls and the peak shifts shorter",
   "both stay the same"
  ],
  "a": 1,
  "e": "Hotter bodies emit more total power and peak at shorter (bluer) wavelengths (Wien's law).",
  "src": "guide"
 },
 {
  "id": "ql-021",
  "cat": "qlight",
  "topic": "de Broglie",
  "diff": "hard",
  "t": "A proton and an electron move at the same speed. Compared with the electron, the proton's de Broglie wavelength is:",
  "o": [
   "much longer",
   "exactly the same",
   "exactly double",
   "much shorter"
  ],
  "a": 3,
  "e": "λ = h/(mv): the proton is ~1800× heavier, so at equal speed its wavelength is far shorter.",
  "src": "guide"
 },
 {
  "id": "ql-022",
  "cat": "qlight",
  "topic": "de Broglie",
  "diff": "medium",
  "t": "Doubling a particle's speed changes its de Broglie wavelength by a factor of:",
  "o": [
   "one half",
   "four",
   "one (unchanged)",
   "two"
  ],
  "a": 0,
  "e": "λ = h/(mv) ∝ 1/v, so doubling v halves the wavelength.",
  "src": "guide"
 },
 {
  "id": "qm-011",
  "cat": "qm",
  "topic": "Uncertainty calc",
  "diff": "hard",
  "t": "An electron's position is known to Δx = 2.0×10⁻¹⁰ m. The minimum uncertainty in momentum is (ℏ = 1.05×10⁻³⁴ J·s):",
  "o": [
   "1.3×10⁻²⁴ kg·m/s",
   "2.6×10⁻¹⁰ kg·m/s",
   "5.3×10⁻²⁵ kg·m/s",
   "2.6×10⁻²⁵ kg·m/s"
  ],
  "a": 3,
  "e": "Δp ≥ ℏ/(2Δx) = 1.05×10⁻³⁴ ÷ (4.0×10⁻¹⁰) ≈ 2.6×10⁻²⁵ kg·m/s.",
  "src": "guide"
 },
 {
  "id": "qm-012",
  "cat": "qm",
  "topic": "Normalization",
  "diff": "medium",
  "t": "The total probability ∫|Ψ|²dx over all space must equal:",
  "o": [
   "1",
   "ℏ",
   "the particle's energy",
   "0"
  ],
  "a": 0,
  "e": "Normalization: the particle is somewhere with certainty, so the probabilities sum to 1.",
  "src": "guide"
 },
 {
  "id": "qm-013",
  "cat": "qm",
  "topic": "Uncertainty",
  "diff": "medium",
  "t": "Which pair of quantities can NOT both be measured exactly at the same time?",
  "o": [
   "energy and charge",
   "mass and speed",
   "position and momentum",
   "force and time"
  ],
  "a": 2,
  "e": "Position and momentum are conjugate: Δx·Δp ≥ ℏ/2, so both cannot be exact simultaneously.",
  "src": "guide"
 },
 {
  "id": "qm-014",
  "cat": "qm",
  "topic": "Hermiticity",
  "diff": "hard",
  "t": "For a Hermitian operator, the expectation value ⟨Â⟩ is guaranteed to be:",
  "o": [
   "a real number",
   "always zero",
   "an imaginary number",
   "always negative"
  ],
  "a": 0,
  "e": "Hermitian operators have real expectation values — essential, since measurements yield real numbers.",
  "src": "guide"
 },
 {
  "id": "qm-015",
  "cat": "qm",
  "topic": "Commutators",
  "diff": "medium",
  "t": "If two operators commute ([Â,B̂] = 0), then their observables:",
  "o": [
   "can never be measured at all",
   "can be known exactly at the same time",
   "must both equal zero",
   "always violate uncertainty"
  ],
  "a": 1,
  "e": "A zero commutator means the quantities are compatible and jointly measurable to any precision.",
  "src": "guide"
 },
 {
  "id": "ex-m-a",
  "cat": "foundations",
  "topic": "Kinematics",
  "diff": "easy",
  "src": "exam",
  "t": "Kinematics studies…",
  "o": [
   "why an object moves.",
   "how an object moves."
  ],
  "a": 1,
  "e": "Kinematics describes how things move (position, velocity, acceleration). The 'why' (forces) is dynamics."
 },
 {
  "id": "ex-m-b",
  "cat": "dynamics",
  "topic": "Force",
  "diff": "easy",
  "src": "exam",
  "t": "A force…",
  "o": [
   "is linear in an object's speed.",
   "changes an object's state of motion."
  ],
  "a": 1,
  "e": "A force is anything that changes an object's state of motion. Only drag happens to be (roughly) linear in speed."
 },
 {
  "id": "ex-m-c",
  "cat": "foundations",
  "topic": "Velocity",
  "diff": "easy",
  "src": "exam",
  "t": "Velocity…",
  "o": [
   "has direction and magnitude.",
   "and speed are identical."
  ],
  "a": 0,
  "e": "Velocity is a vector (direction + magnitude); speed is just its magnitude, so they are not identical."
 },
 {
  "id": "ex-m-d",
  "cat": "dynamics",
  "topic": "Newton's laws",
  "diff": "medium",
  "src": "exam",
  "t": "Newton's laws…",
  "o": [
   "relate force and acceleration.",
   "are integration techniques.",
   "apply everywhere and always."
  ],
  "a": 0,
  "e": "They link force and acceleration. They are not universal — they fail near light speed and in accelerating frames."
 },
 {
  "id": "ex-m-e",
  "cat": "momentum",
  "topic": "Conservation laws",
  "diff": "medium",
  "src": "exam",
  "t": "Conservation laws apply to…",
  "o": [
   "mass.",
   "velocity."
  ],
  "a": 0,
  "e": "Mass (like energy, momentum, charge) is conserved. Velocity is not a conserved quantity."
 },
 {
  "id": "ex-m-f",
  "cat": "dynamics",
  "topic": "Galilean relativity",
  "diff": "medium",
  "src": "exam",
  "t": "When walking through a train, for someone outside…",
  "o": [
   "your's and the train's speed add up.",
   "the person inside gets accelerated."
  ],
  "a": 0,
  "e": "Galilean velocity addition: ground speed = train speed + walking speed. Walking at steady speed involves no acceleration."
 },
 {
  "id": "ex-m-g",
  "cat": "energy",
  "topic": "Potential energy",
  "diff": "medium",
  "src": "exam",
  "t": "An object's potential energy…",
  "o": [
   "is linear in the lifted height.",
   "is conserved."
  ],
  "a": 0,
  "e": "E_pot = mgh is proportional to height. Potential energy alone is not conserved — only the total mechanical energy is."
 },
 {
  "id": "ex-m-h",
  "cat": "dynamics",
  "topic": "Gravitation",
  "diff": "medium",
  "src": "exam",
  "t": "Newton's law of gravitation is…",
  "o": [
   "also known as inverse square law.",
   "F⃗ = mg."
  ],
  "a": 0,
  "e": "Universal gravitation F = Gm₁m₂/r² falls off as 1/r² (inverse-square). F = mg is only the near-surface approximation."
 },
 {
  "id": "ex-m-i",
  "cat": "energy",
  "topic": "Inclines",
  "diff": "medium",
  "src": "exam",
  "t": "When an object slides down a frictionless incline,…",
  "o": [
   "its acceleration decreases.",
   "kinetic energy grows."
  ],
  "a": 1,
  "e": "Acceleration is constant (g·sinθ) on a straight incline; the kinetic energy grows as the object speeds up."
 },
 {
  "id": "ex-m-j",
  "cat": "rotation",
  "topic": "Angular momentum",
  "diff": "medium",
  "src": "exam",
  "t": "Pulling your arms inwards on a spinning chair,…",
  "o": [
   "makes you turn faster.",
   "makes you turn slower."
  ],
  "a": 0,
  "e": "Angular momentum L = Iω is conserved; pulling in lowers I, so ω rises — you spin faster."
 },
 {
  "id": "ex-m-k",
  "cat": "momentum",
  "topic": "Elastic collisions",
  "diff": "medium",
  "src": "exam",
  "t": "Elastic collisions conserve…",
  "o": [
   "the total energy.",
   "kinetic energy."
  ],
  "a": 1,
  "e": "What defines an elastic collision is that kinetic energy is conserved. Total energy is conserved in every collision, so it doesn't distinguish them."
 },
 {
  "id": "ex-m-l",
  "cat": "dynamics",
  "topic": "Fictitious forces",
  "diff": "medium",
  "src": "exam",
  "t": "Fictitious forces…",
  "o": [
   "appear in rotating systems.",
   "are conservative forces."
  ],
  "a": 0,
  "e": "Rotating frames are accelerating, so fictitious forces (centrifugal, Coriolis) appear. They are not conservative forces."
 },
 {
  "id": "ps-f-1",
  "cat": "foundations",
  "topic": "Acceleration",
  "diff": "easy",
  "src": "style",
  "t": "Acceleration…",
  "o": [
   "is always caused by gravity.",
   "is the rate of change of velocity."
  ],
  "a": 1,
  "e": "a = dv/dt — any change in velocity (speeding up, slowing, or turning), not only gravity."
 },
 {
  "id": "ps-f-2",
  "cat": "foundations",
  "topic": "Displacement",
  "diff": "easy",
  "src": "style",
  "t": "A displacement…",
  "o": [
   "is always positive.",
   "can be negative."
  ],
  "a": 1,
  "e": "Displacement is a vector and carries a sign; distance is the non-negative one."
 },
 {
  "id": "ps-f-3",
  "cat": "foundations",
  "topic": "Free fall",
  "diff": "medium",
  "src": "style",
  "t": "In a vacuum, a heavy and a light object dropped together…",
  "o": [
   "land with the heavy one first.",
   "land at the same time."
  ],
  "a": 1,
  "e": "The mass cancels in a = g, so both fall identically when there is no air resistance."
 },
 {
  "id": "ps-f-4",
  "cat": "foundations",
  "topic": "Speed vs velocity",
  "diff": "easy",
  "src": "style",
  "t": "Average speed…",
  "o": [
   "is distance divided by time.",
   "can be negative."
  ],
  "a": 0,
  "e": "Speed is a non-negative scalar (distance/time); only velocity carries a sign."
 },
 {
  "id": "ps-f-5",
  "cat": "foundations",
  "topic": "Vectors",
  "diff": "medium",
  "src": "style",
  "t": "A quantity with both size and direction is…",
  "o": [
   "a unit.",
   "a vector.",
   "a scalar."
  ],
  "a": 1,
  "e": "Vectors (position, velocity, force) have direction; scalars (mass, speed, energy) do not."
 },
 {
  "id": "ps-d-1",
  "cat": "dynamics",
  "topic": "Newton's 3rd law",
  "diff": "medium",
  "src": "style",
  "t": "Newton's third-law force pairs…",
  "o": [
   "act on the same body.",
   "act on two different bodies."
  ],
  "a": 1,
  "e": "Action and reaction are equal and opposite but always act on different objects, so they never cancel on one body."
 },
 {
  "id": "ps-d-2",
  "cat": "dynamics",
  "topic": "Mass",
  "diff": "easy",
  "src": "style",
  "t": "Mass…",
  "o": [
   "measures an object's inertia.",
   "is the same thing as weight."
  ],
  "a": 0,
  "e": "Mass measures resistance to acceleration; weight is the gravitational force mg on that mass."
 },
 {
  "id": "ps-d-3",
  "cat": "dynamics",
  "topic": "Equilibrium",
  "diff": "medium",
  "src": "style",
  "t": "An object in equilibrium…",
  "o": [
   "has zero net force.",
   "must be at rest."
  ],
  "a": 0,
  "e": "Zero net force means zero acceleration — it can be at rest or moving at constant velocity."
 },
 {
  "id": "ps-d-4",
  "cat": "dynamics",
  "topic": "Drag",
  "diff": "medium",
  "src": "style",
  "t": "Air resistance on a falling body…",
  "o": [
   "stays constant.",
   "grows with its speed."
  ],
  "a": 1,
  "e": "Drag increases with speed, which is why a falling body approaches a terminal velocity."
 },
 {
  "id": "ps-d-5",
  "cat": "dynamics",
  "topic": "Terminal velocity",
  "diff": "medium",
  "src": "style",
  "t": "Terminal velocity is reached when…",
  "o": [
   "the object stops moving.",
   "drag balances the driving force."
  ],
  "a": 1,
  "e": "At terminal velocity the net force is zero (drag cancels gravity/drive), so the speed stays constant — not zero."
 },
 {
  "id": "ps-d-6",
  "cat": "dynamics",
  "topic": "2nd law",
  "diff": "easy",
  "src": "style",
  "t": "For a fixed mass, doubling the net force…",
  "o": [
   "halves the acceleration.",
   "doubles the acceleration."
  ],
  "a": 1,
  "e": "a = F/m, so acceleration is proportional to the net force."
 },
 {
  "id": "ps-e-1",
  "cat": "energy",
  "topic": "Work",
  "diff": "medium",
  "src": "style",
  "t": "A force does work only when…",
  "o": [
   "it is applied to an object.",
   "it acts along the motion."
  ],
  "a": 1,
  "e": "Work uses the component of force along the displacement; a perpendicular force does zero work."
 },
 {
  "id": "ps-e-2",
  "cat": "energy",
  "topic": "Kinetic energy",
  "diff": "medium",
  "src": "style",
  "t": "Kinetic energy…",
  "o": [
   "scales with the speed squared.",
   "scales with the speed."
  ],
  "a": 0,
  "e": "E = ½mv², so it depends on v²: doubling the speed quadruples the energy."
 },
 {
  "id": "ps-e-3",
  "cat": "energy",
  "topic": "Friction",
  "diff": "easy",
  "src": "style",
  "t": "Friction…",
  "o": [
   "conserves mechanical energy.",
   "dissipates energy as heat."
  ],
  "a": 1,
  "e": "Friction is non-conservative; it converts mechanical energy into heat."
 },
 {
  "id": "ps-e-4",
  "cat": "energy",
  "topic": "Conservation",
  "diff": "medium",
  "src": "style",
  "t": "Total mechanical energy is conserved when…",
  "o": [
   "only conservative forces act.",
   "any forces at all act."
  ],
  "a": 0,
  "e": "With non-conservative forces (friction, drag) present, mechanical energy is lost to heat."
 },
 {
  "id": "ps-e-5",
  "cat": "energy",
  "topic": "Potential energy",
  "diff": "easy",
  "src": "style",
  "t": "Doubling an object's height…",
  "o": [
   "doubles its potential energy.",
   "quadruples it."
  ],
  "a": 0,
  "e": "E_pot = mgh is linear in height, so twice the height is twice the energy."
 },
 {
  "id": "ps-m-1",
  "cat": "momentum",
  "topic": "Conservation",
  "diff": "medium",
  "src": "style",
  "t": "A system's total momentum…",
  "o": [
   "is always conserved no matter what.",
   "is conserved when no external force acts."
  ],
  "a": 1,
  "e": "Momentum is conserved only if the net external force is zero; an outside force changes it."
 },
 {
  "id": "ps-m-2",
  "cat": "momentum",
  "topic": "Inelastic",
  "diff": "easy",
  "src": "style",
  "t": "In an inelastic collision…",
  "o": [
   "momentum is lost.",
   "kinetic energy is lost."
  ],
  "a": 1,
  "e": "Momentum is always conserved (no external force); the inelastic case loses kinetic energy to heat and deformation."
 },
 {
  "id": "ps-m-3",
  "cat": "momentum",
  "topic": "Rockets",
  "diff": "medium",
  "src": "style",
  "t": "A rocket accelerates by…",
  "o": [
   "expelling mass backwards.",
   "pushing against the air."
  ],
  "a": 0,
  "e": "By Newton's third law it pushes exhaust gas backward; it works even in the vacuum of space."
 },
 {
  "id": "ps-m-4",
  "cat": "momentum",
  "topic": "Elastic 1D",
  "diff": "medium",
  "src": "style",
  "t": "Two equal masses collide elastically head-on (one at rest). Afterwards they…",
  "o": [
   "exchange velocities.",
   "move off together."
  ],
  "a": 0,
  "e": "Equal-mass elastic collisions swap velocities; moving off together would be perfectly inelastic."
 },
 {
  "id": "ps-m-5",
  "cat": "momentum",
  "topic": "Impulse",
  "diff": "medium",
  "src": "style",
  "t": "The impulse delivered to an object equals…",
  "o": [
   "its change in kinetic energy.",
   "its change in momentum."
  ],
  "a": 1,
  "e": "Impulse = force × time = change in momentum (the impulse–momentum theorem)."
 },
 {
  "id": "ps-r-1",
  "cat": "rotation",
  "topic": "Torque",
  "diff": "easy",
  "src": "style",
  "t": "Torque is…",
  "o": [
   "the rotational analogue of force.",
   "the rotational analogue of momentum."
  ],
  "a": 0,
  "e": "Torque turns things (τ = dL/dt), playing the role force does in straight-line motion."
 },
 {
  "id": "ps-r-2",
  "cat": "rotation",
  "topic": "Conservation",
  "diff": "medium",
  "src": "style",
  "t": "Angular momentum is conserved when…",
  "o": [
   "there is no net external force.",
   "there is no net external torque."
  ],
  "a": 1,
  "e": "τ = dL/dt, so zero net torque keeps L constant. (Zero net force conserves linear momentum.)"
 },
 {
  "id": "ps-r-3",
  "cat": "rotation",
  "topic": "Moment of inertia",
  "diff": "medium",
  "src": "style",
  "t": "A larger moment of inertia means it is…",
  "o": [
   "harder to change the rotation.",
   "easier to spin up quickly."
  ],
  "a": 0,
  "e": "Moment of inertia is rotational 'mass' — bigger I resists changes in spin."
 },
 {
  "id": "ps-r-4",
  "cat": "rotation",
  "topic": "v = ωr",
  "diff": "medium",
  "src": "style",
  "t": "On a rotating disk, a point farther from the axis has…",
  "o": [
   "a higher angular speed.",
   "a higher linear speed."
  ],
  "a": 1,
  "e": "All points share the same ω, but v = ωr grows with distance from the axis."
 },
 {
  "id": "ps-o-1",
  "cat": "oscillations",
  "topic": "Stiffness",
  "diff": "easy",
  "src": "style",
  "t": "A stiffer spring makes the oscillation…",
  "o": [
   "faster.",
   "slower."
  ],
  "a": 0,
  "e": "ω = √(k/m): larger k raises the frequency."
 },
 {
  "id": "ps-o-2",
  "cat": "oscillations",
  "topic": "Damping",
  "diff": "easy",
  "src": "style",
  "t": "Damping…",
  "o": [
   "increases its amplitude.",
   "removes energy from an oscillator."
  ],
  "a": 1,
  "e": "Damping (drag) drains energy, so the amplitude decays over time."
 },
 {
  "id": "ps-o-3",
  "cat": "oscillations",
  "topic": "Resonance",
  "diff": "medium",
  "src": "style",
  "t": "Resonance occurs when the driving frequency…",
  "o": [
   "is far above the natural frequency.",
   "matches the natural frequency."
  ],
  "a": 1,
  "e": "Driving at ω = ω₀ pumps energy in step each cycle, so the amplitude builds up."
 },
 {
  "id": "ps-o-4",
  "cat": "oscillations",
  "topic": "SHM",
  "diff": "medium",
  "src": "style",
  "t": "In simple harmonic motion, the acceleration is…",
  "o": [
   "constant in time.",
   "proportional to minus the displacement."
  ],
  "a": 1,
  "e": "m·z̈ = −kz: acceleration points back toward equilibrium, proportional to −z."
 },
 {
  "id": "ps-o-5",
  "cat": "oscillations",
  "topic": "Mass effect",
  "diff": "medium",
  "src": "style",
  "t": "Adding mass to the same spring makes it oscillate…",
  "o": [
   "more quickly.",
   "more slowly."
  ],
  "a": 1,
  "e": "ω = √(k/m) decreases as m grows, so the oscillation slows."
 },
 {
  "id": "ps-w-1",
  "cat": "waves",
  "topic": "What waves carry",
  "diff": "easy",
  "src": "style",
  "t": "A travelling wave transports…",
  "o": [
   "matter along with it.",
   "energy, not matter."
  ],
  "a": 1,
  "e": "The medium oscillates in place; only energy moves along the wave."
 },
 {
  "id": "ps-w-2",
  "cat": "waves",
  "topic": "Wave types",
  "diff": "easy",
  "src": "style",
  "t": "Sound in air is…",
  "o": [
   "a transverse wave.",
   "a longitudinal wave."
  ],
  "a": 1,
  "e": "Air is compressed and rarefied along the travel direction — longitudinal."
 },
 {
  "id": "ps-w-3",
  "cat": "waves",
  "topic": "v = λf",
  "diff": "medium",
  "src": "style",
  "t": "At fixed wave speed, raising the frequency makes the wavelength…",
  "o": [
   "shorter.",
   "longer."
  ],
  "a": 0,
  "e": "v = λf is fixed by the medium, so higher f forces shorter λ."
 },
 {
  "id": "ps-w-4",
  "cat": "waves",
  "topic": "Standing waves",
  "diff": "medium",
  "src": "style",
  "t": "On a string fixed at both ends, only certain frequencies…",
  "o": [
   "are absorbed by the string.",
   "fit and form standing waves."
  ],
  "a": 1,
  "e": "The ends must be nodes, so only wavelengths with k = nπ/L fit (the harmonics)."
 },
 {
  "id": "ps-w-5",
  "cat": "waves",
  "topic": "Nodes",
  "diff": "easy",
  "src": "style",
  "t": "A node of a standing wave is a point that…",
  "o": [
   "never moves.",
   "moves with the largest amplitude."
  ],
  "a": 0,
  "e": "Nodes sit where sin(kx) = 0, so the displacement there is always zero (antinodes move most)."
 },
 {
  "id": "ps-w-6",
  "cat": "waves",
  "topic": "Wave energy",
  "diff": "medium",
  "src": "style",
  "t": "The energy carried by a wave scales with…",
  "o": [
   "the amplitude.",
   "the amplitude squared."
  ],
  "a": 1,
  "e": "Power ∝ A², so doubling the amplitude carries four times the energy."
 },
 {
  "id": "ps-ql-1",
  "cat": "qlight",
  "topic": "Black body",
  "diff": "medium",
  "src": "style",
  "t": "A hotter black body glows…",
  "o": [
   "redder (longer peak wavelength).",
   "bluer (shorter peak wavelength)."
  ],
  "a": 1,
  "e": "Wien's law λ_max = b/T: higher T shifts the peak to shorter (bluer) wavelengths."
 },
 {
  "id": "ps-ql-2",
  "cat": "qlight",
  "topic": "Spectra",
  "diff": "medium",
  "src": "style",
  "t": "The light emitted by atoms forms…",
  "o": [
   "discrete spectral lines.",
   "a smooth continuous band."
  ],
  "a": 0,
  "e": "Electrons jump between discrete energy levels, so only specific photon energies (lines) are emitted."
 },
 {
  "id": "ps-ql-3",
  "cat": "qlight",
  "topic": "Energy levels",
  "diff": "medium",
  "src": "style",
  "t": "The Bohr energy levels of hydrogen are…",
  "o": [
   "negative, because the electron is bound.",
   "positive and freely chosen."
  ],
  "a": 0,
  "e": "Eₙ = −13.6/n² eV; the negative sign means the electron is bound (E = 0 is a free electron)."
 },
 {
  "id": "ps-ql-4",
  "cat": "qlight",
  "topic": "Duality",
  "diff": "easy",
  "src": "style",
  "t": "Light behaves as…",
  "o": [
   "only a wave.",
   "both a wave and a particle."
  ],
  "a": 1,
  "e": "Interference shows its wave nature; black-body and photon effects show its particle nature."
 },
 {
  "id": "ps-ql-5",
  "cat": "qlight",
  "topic": "de Broglie",
  "diff": "medium",
  "src": "style",
  "t": "At the same speed, a heavier particle has…",
  "o": [
   "a shorter de Broglie wavelength.",
   "a longer de Broglie wavelength."
  ],
  "a": 0,
  "e": "λ = h/(mv): larger mass gives a smaller wavelength."
 },
 {
  "id": "ps-ql-6",
  "cat": "qlight",
  "topic": "Double slit",
  "diff": "hard",
  "src": "style",
  "t": "In the double-slit experiment, a single electron…",
  "o": [
   "interferes with itself.",
   "is split into two electrons.",
   "collides with other electrons."
  ],
  "a": 0,
  "e": "Even one electron at a time builds an interference pattern, so it is delocalized and passes through both slits."
 },
 {
  "id": "ps-qm-1",
  "cat": "qm",
  "topic": "Probability",
  "diff": "medium",
  "src": "style",
  "t": "The square of the wave function gives…",
  "o": [
   "a probability density.",
   "the particle's energy."
  ],
  "a": 0,
  "e": "|Ψ|² is the probability per unit length (or volume) of finding the particle."
 },
 {
  "id": "ps-qm-2",
  "cat": "qm",
  "topic": "Uncertainty",
  "diff": "medium",
  "src": "style",
  "t": "Heisenberg's uncertainty principle is…",
  "o": [
   "a flaw in our instruments.",
   "a fundamental limit of nature."
  ],
  "a": 1,
  "e": "It is built into quantum mechanics (non-commuting operators), not a measurement imperfection."
 },
 {
  "id": "ps-qm-3",
  "cat": "qm",
  "topic": "Uncertainty",
  "diff": "medium",
  "src": "style",
  "t": "Position and momentum…",
  "o": [
   "cannot both be known exactly at once.",
   "can both be measured exactly together."
  ],
  "a": 0,
  "e": "Δx·Δp ≥ ℏ/2: pinning one down perfectly makes the other completely uncertain."
 },
 {
  "id": "ps-qm-4",
  "cat": "qm",
  "topic": "Operators",
  "diff": "medium",
  "src": "style",
  "t": "In quantum mechanics, measurable quantities are represented by…",
  "o": [
   "operators.",
   "ordinary single numbers."
  ],
  "a": 0,
  "e": "Observables are Hermitian operators acting on the wave function (e.g. p̂ = −iℏ ∂/∂x)."
 },
 {
  "id": "ps-qm-5",
  "cat": "qm",
  "topic": "Normalization",
  "diff": "easy",
  "src": "style",
  "t": "The total probability of finding the particle anywhere equals…",
  "o": [
   "one.",
   "zero."
  ],
  "a": 0,
  "e": "∫|Ψ|²dx = 1 — the particle is certainly somewhere."
 },
 {
  "id": "qm-016",
  "cat": "qm",
  "topic": "Schrödinger equation",
  "diff": "medium",
  "src": "guide",
  "t": "The time-independent Schrödinger equation Ĥψ = Eψ is, mathematically, an example of:",
  "o": [
   "a normalization condition",
   "a wave-speed formula",
   "a conservation law",
   "an eigenvalue equation"
  ],
  "a": 3,
  "e": "Ĥψ = Eψ has solutions only for special E (eigenvalues) and matching ψ (eigenfunctions) — those E are the allowed energies."
 },
 {
  "id": "qm-017",
  "cat": "qm",
  "topic": "Schrödinger equation",
  "diff": "medium",
  "src": "guide",
  "t": "In the Hamiltonian Ĥ = p̂²/2m + V(x), the term p̂²/2m represents the:",
  "o": [
   "potential energy",
   "total energy",
   "rest energy",
   "kinetic energy"
  ],
  "a": 3,
  "e": "p̂²/2m is the kinetic-energy operator; V(x) is the potential energy; together they give the total energy Ĥ."
 },
 {
  "id": "qm-018",
  "cat": "qm",
  "topic": "Schrödinger equation",
  "diff": "medium",
  "src": "guide",
  "t": "Solving the Schrödinger equation for a given potential V(x) yields:",
  "o": [
   "only the particle's speed",
   "the classical trajectory",
   "the allowed energies and their wavefunctions",
   "the value of Planck's constant"
  ],
  "a": 2,
  "e": "The boundary conditions pick out a discrete set of allowed energies E and the wave functions ψ that go with them."
 },
 {
  "id": "qm-019",
  "cat": "qm",
  "topic": "Particle in a box",
  "diff": "easy",
  "src": "guide",
  "t": "For a particle in an infinite 1D box, the allowed energies scale with the quantum number n as:",
  "o": [
   "√n",
   "n²",
   "1/n",
   "n"
  ],
  "a": 1,
  "e": "E_n = (ℏ²π²/2mL²)·n², so the energy grows with n²."
 },
 {
  "id": "qm-020",
  "cat": "qm",
  "topic": "Particle in a box",
  "diff": "medium",
  "src": "guide",
  "t": "Compared with the ground state (n=1), the n=2 level of an infinite box has an energy that is:",
  "o": [
   "twice as large",
   "the same",
   "eight times larger",
   "four times larger"
  ],
  "a": 3,
  "e": "E_n ∝ n², so E₂/E₁ = 2² = 4."
 },
 {
  "id": "qm-021",
  "cat": "qm",
  "topic": "Particle in a box",
  "diff": "hard",
  "src": "guide",
  "t": "An electron in a box has ground-state energy E₁. The energy of the n=3 state is:",
  "o": [
   "E₁/9",
   "6E₁",
   "9E₁",
   "3E₁"
  ],
  "a": 2,
  "e": "E_n ∝ n², so E₃ = 3²E₁ = 9E₁."
 },
 {
  "id": "qm-022",
  "cat": "qm",
  "topic": "Particle in a box",
  "diff": "medium",
  "src": "guide",
  "t": "The lowest possible energy of a particle confined to a box is:",
  "o": [
   "greater than zero",
   "negative",
   "infinite",
   "exactly zero"
  ],
  "a": 0,
  "e": "The n=1 level E₁ ≠ 0: a confined quantum particle always has a non-zero 'zero-point' energy."
 },
 {
  "id": "qm-023",
  "cat": "qm",
  "topic": "Particle in a box",
  "diff": "medium",
  "src": "guide",
  "t": "Squeezing a particle into a smaller box (smaller L) makes its energy levels:",
  "o": [
   "unchanged",
   "lower",
   "exactly zero",
   "higher"
  ],
  "a": 3,
  "e": "E_n ∝ 1/L², so a smaller box raises every level — an echo of the uncertainty principle."
 },
 {
  "id": "qm-024",
  "cat": "qm",
  "topic": "Particle in a box",
  "diff": "easy",
  "src": "guide",
  "t": "At the rigid walls of an infinite square well, the wavefunction must be:",
  "o": [
   "a maximum",
   "infinite",
   "zero",
   "negative"
  ],
  "a": 2,
  "e": "The infinite walls force ψ(0) = ψ(L) = 0 — the same node condition as a string fixed at both ends."
 },
 {
  "id": "qm-025",
  "cat": "qm",
  "topic": "Particle in a box",
  "diff": "hard",
  "src": "guide",
  "t": "As the box width L grows without limit (L → ∞), the energy levels:",
  "o": [
   "merge into a continuum, so quantization disappears",
   "become negative",
   "spread further and further apart",
   "all drop to exactly zero"
  ],
  "a": 0,
  "e": "The spacing E_n − E_m → 0 as L → ∞, recovering the classical free particle with any energy."
 },
 {
  "id": "qm-026",
  "cat": "qm",
  "topic": "Finite well",
  "diff": "medium",
  "src": "guide",
  "t": "In a finite potential well, just outside the well the wavefunction:",
  "o": [
   "decays exponentially",
   "keeps oscillating forever",
   "stays perfectly constant",
   "is exactly zero everywhere"
  ],
  "a": 0,
  "e": "Outside, ψ ~ e^(−qx): it doesn't vanish at the wall but decays exponentially into the barrier."
 },
 {
  "id": "qm-027",
  "cat": "qm",
  "topic": "Finite well",
  "diff": "medium",
  "src": "guide",
  "t": "Finding a particle in a region where its energy E is below the potential U (classically forbidden) is called:",
  "o": [
   "diffraction",
   "quantum tunnelling",
   "refraction",
   "resonance"
  ],
  "a": 1,
  "e": "The wavefunction leaks past the walls, giving a non-zero probability of being in the classically forbidden region — tunnelling."
 },
 {
  "id": "qm-028",
  "cat": "qm",
  "topic": "Finite well",
  "diff": "hard",
  "src": "guide",
  "t": "Compared with the infinite square well, a finite well has:",
  "o": [
   "exactly one level always at zero",
   "only a finite number of bound states",
   "infinitely many bound states too",
   "no bound states at all"
  ],
  "a": 1,
  "e": "Because the walls are finite, only a limited number of states have E < U; the infinite well has an endless ladder."
 },
 {
  "id": "qm-029",
  "cat": "qm",
  "topic": "Finite well",
  "diff": "hard",
  "src": "guide",
  "t": "In the finite well, the allowed energies are obtained from:",
  "o": [
   "Newton's second law",
   "a simple linear equation",
   "a transcendental equation solved numerically",
   "the formula E_n ∝ n² exactly"
  ],
  "a": 2,
  "e": "Matching ψ and ψ′ at both walls gives tan(kL) = 2qk/(k²−q²), which can only be solved numerically or graphically."
 },
 {
  "id": "qm-030",
  "cat": "qm",
  "topic": "Finite well",
  "diff": "hard",
  "src": "guide",
  "t": "Outside a finite well the decay constant is q = √(2m(U−E)/ℏ²). The tail decays faster (less tunnelling) when:",
  "o": [
   "E is very close to U",
   "the particle's mass is smaller",
   "the well is made wider",
   "the particle is more deeply bound (U − E is larger)"
  ],
  "a": 3,
  "e": "A larger U − E gives a larger q, so e^(−qx) decays more steeply and the particle leaks out less."
 },
 {
  "id": "qm-031",
  "cat": "qm",
  "topic": "Finite well",
  "diff": "medium",
  "src": "guide",
  "t": "Quantum tunnelling is the physical basis of:",
  "o": [
   "why the sky is blue",
   "the scanning tunnelling microscope and alpha decay",
   "the conservation of momentum",
   "Newton's law of gravitation"
  ],
  "a": 1,
  "e": "Particles crossing classically forbidden barriers explain α-decay, tunnel diodes and the STM."
 },
 {
  "id": "qm-032",
  "cat": "qm",
  "topic": "Particle in a box",
  "diff": "hard",
  "src": "guide",
  "t": "Doubling the width L of an infinite box changes the ground-state energy by a factor of:",
  "o": [
   "two",
   "four",
   "one half",
   "one quarter"
  ],
  "a": 3,
  "e": "E₁ ∝ 1/L², so doubling L multiplies the energy by 1/2² = ¼."
 },
 {
  "id": "qm-033",
  "cat": "qm",
  "topic": "Schrödinger equation",
  "diff": "medium",
  "src": "guide",
  "t": "Energy quantization (a discrete set of allowed energies) arises when solving the Schrödinger equation because of:",
  "o": [
   "friction inside the well",
   "the colour of the particle",
   "the value of the particle's charge",
   "the boundary conditions on the wavefunction"
  ],
  "a": 3,
  "e": "Requiring ψ to be well-behaved and continuous at boundaries selects only certain energies — the quantized levels."
 },
 {
  "id": "pe-1",
  "cat": "qlight",
  "topic": "Photoelectric effect",
  "diff": "medium",
  "src": "guide",
  "t": "In the photoelectric effect, the maximum kinetic energy of an ejected electron is:",
  "o": [
   "hf + φ",
   "φ − hf",
   "hf × φ",
   "hf − φ"
  ],
  "a": 3,
  "e": "Einstein's equation: the photon's energy hf pays the work function φ; the rest is kinetic energy, KE_max = hf − φ."
 },
 {
  "id": "pe-2",
  "cat": "qlight",
  "topic": "Photoelectric effect",
  "diff": "medium",
  "src": "guide",
  "t": "Above the threshold frequency, increasing the light's intensity (brightness) increases:",
  "o": [
   "the maximum kinetic energy of each electron",
   "the metal's work function",
   "the number of electrons ejected",
   "the threshold frequency"
  ],
  "a": 2,
  "e": "More intense light = more photons = more electrons, but each photon's energy (hf) is unchanged, so the max KE stays the same."
 },
 {
  "id": "pe-3",
  "cat": "qlight",
  "topic": "Photoelectric effect",
  "diff": "hard",
  "src": "guide",
  "t": "Below the threshold frequency, shining much brighter light on the metal:",
  "o": [
   "ejects a few slow electrons",
   "ejects electrons after a delay",
   "ejects the fastest electrons",
   "still ejects no electrons at all"
  ],
  "a": 3,
  "e": "If hf < φ, no single photon has enough energy to free an electron — brightness (more such photons) cannot help."
 },
 {
  "id": "pe-4",
  "cat": "qlight",
  "topic": "Photoelectric effect",
  "diff": "easy",
  "src": "guide",
  "t": "The work function φ of a metal is:",
  "o": [
   "the kinetic energy of a freed electron",
   "the energy of one photon of light",
   "the minimum energy needed to free an electron from it",
   "the metal's total internal energy"
  ],
  "a": 2,
  "e": "φ is the binding energy an electron must overcome to escape the surface; it sets the threshold frequency f₀ = φ/h."
 },
 {
  "id": "pe-5",
  "cat": "qlight",
  "topic": "Photoelectric effect",
  "diff": "medium",
  "src": "guide",
  "t": "The photoelectric effect is evidence that light behaves as:",
  "o": [
   "a flow of electrons",
   "a magnetic field",
   "a stream of particles (photons)",
   "a continuous wave only"
  ],
  "a": 2,
  "e": "That light delivers energy in discrete lumps (photons) — with a threshold and no time delay — is the particle evidence for light."
 },
 {
  "id": "pe-6",
  "cat": "qlight",
  "topic": "Photoelectric effect",
  "diff": "hard",
  "src": "guide",
  "t": "Photons of energy 4.0 eV strike a metal whose work function is 2.5 eV. The maximum electron kinetic energy is:",
  "o": [
   "1.5 eV",
   "0 eV",
   "6.5 eV",
   "2.5 eV"
  ],
  "a": 0,
  "e": "KE_max = hf − φ = 4.0 − 2.5 = 1.5 eV."
 },
 {
  "id": "pe-7",
  "cat": "qlight",
  "topic": "Photoelectric effect",
  "diff": "hard",
  "src": "guide",
  "t": "A metal has work function 3.0 eV. A photon exactly at the threshold frequency has energy:",
  "o": [
   "0 eV",
   "3.0 eV",
   "6.0 eV",
   "1.5 eV"
  ],
  "a": 1,
  "e": "At the threshold f₀ = φ/h, the photon energy hf₀ equals the work function (3.0 eV), giving KE_max = 0."
 },
 {
  "id": "pe-8",
  "cat": "qlight",
  "topic": "Photons",
  "diff": "medium",
  "src": "guide",
  "t": "A photon's momentum is related to its wavelength by:",
  "o": [
   "p = h/λ",
   "p = hλ",
   "p = mλ",
   "p = λ/h"
  ],
  "a": 0,
  "e": "A photon is massless but carries momentum p = E/c = h/λ."
 },
 {
  "id": "pe-9",
  "cat": "qlight",
  "topic": "Photons",
  "diff": "easy",
  "src": "guide",
  "t": "The energy of a single photon of frequency f is:",
  "o": [
   "hf²",
   "h/f",
   "hf",
   "½hf"
  ],
  "a": 2,
  "e": "E = hf = ℏω, where h is Planck's constant."
 },
 {
  "id": "bb-1",
  "cat": "qlight",
  "topic": "Ultraviolet catastrophe",
  "diff": "hard",
  "src": "guide",
  "t": "The 'ultraviolet catastrophe' is the classical prediction that a black body's intensity:",
  "o": [
   "peaks in the radio range",
   "drops to zero at all wavelengths",
   "is independent of temperature",
   "diverges to infinity at short wavelengths"
  ],
  "a": 3,
  "e": "The Rayleigh–Jeans law (classical) blows up as λ → 0, contradicting experiment — fixed only by Planck's quanta."
 },
 {
  "id": "bb-2",
  "cat": "qlight",
  "topic": "Planck's law",
  "diff": "medium",
  "src": "guide",
  "t": "Planck resolved the black-body problem by assuming that:",
  "o": [
   "energy is emitted in discrete quanta E = hf",
   "atoms cannot vibrate",
   "light has no momentum",
   "temperature is irrelevant"
  ],
  "a": 0,
  "e": "Quantizing the oscillator energies (E = hf) reproduces the real spectrum and launched quantum physics."
 },
 {
  "id": "bb-3",
  "cat": "qlight",
  "topic": "Rayleigh–Jeans",
  "diff": "medium",
  "src": "guide",
  "t": "The classical Rayleigh–Jeans law agrees with experiment only at:",
  "o": [
   "all wavelengths",
   "no wavelengths",
   "long wavelengths",
   "short wavelengths"
  ],
  "a": 2,
  "e": "It matches the data for large λ but diverges for small λ (the ultraviolet catastrophe)."
 },
 {
  "id": "bb-4",
  "cat": "qlight",
  "topic": "Stefan–Boltzmann",
  "diff": "hard",
  "src": "guide",
  "t": "The total power radiated by a black body rises with absolute temperature as:",
  "o": [
   "T",
   "√T",
   "T⁴",
   "T²"
  ],
  "a": 2,
  "e": "The Stefan–Boltzmann law: total radiated power ∝ T⁴, so doubling T gives 16× the power."
 },
 {
  "id": "rot-1",
  "cat": "rotation",
  "topic": "Newton's 2nd law (rotation)",
  "diff": "medium",
  "src": "guide",
  "t": "The rotational analogue of Newton's second law F = ma is:",
  "o": [
   "E = ½Iω²",
   "τ = Iα",
   "L = Iω",
   "τ = r × p"
  ],
  "a": 1,
  "e": "A net torque τ produces angular acceleration α through the moment of inertia: τ = Iα."
 },
 {
  "id": "rot-2",
  "cat": "rotation",
  "topic": "Symbols",
  "diff": "hard",
  "src": "guide",
  "t": "In the formula |L| = |r||p|·sin α, the symbol α stands for:",
  "o": [
   "the moment of inertia",
   "the torque",
   "the angle between the vectors r and p",
   "the angular acceleration"
  ],
  "a": 2,
  "e": "Here α is the angle between r⃗ and p⃗ in the cross product — NOT the angular acceleration (which is also written α)."
 },
 {
  "id": "rot-3",
  "cat": "rotation",
  "topic": "Symbols",
  "diff": "easy",
  "src": "guide",
  "t": "Angular acceleration α is defined as:",
  "o": [
   "the angle between two vectors",
   "the rate of change of angular velocity, dω/dt",
   "the rate of change of angle, dθ/dt",
   "the moment of inertia times ω"
  ],
  "a": 1,
  "e": "α = dω/dt (rad/s²) is the rotational analogue of linear acceleration a = dv/dt."
 },
 {
  "id": "rot-4",
  "cat": "rotation",
  "topic": "Cross product",
  "diff": "medium",
  "src": "guide",
  "t": "The cross product r⃗ × F⃗ (the torque) points:",
  "o": [
   "opposite to the motion",
   "perpendicular to both r⃗ and F⃗ (right-hand rule)",
   "along the direction of r⃗",
   "along the direction of F⃗"
  ],
  "a": 1,
  "e": "A cross product is always perpendicular to both input vectors; its direction follows the right-hand rule."
 }
];
