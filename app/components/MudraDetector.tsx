'use client'

import { useEffect, useRef, useState, useCallback } from 'react'

type MudraId =
  | 'gyan' | 'shuni' | 'prithvi' | 'buddhi'
  | 'prana' | 'apana' | 'vayu' | 'dhyana'
  | 'surya' | 'mushti' | 'linga' | 'karana'
  | 'chinmaya' | 'kubera' | 'mrigi' | 'hamsasya'
  | 'mukula' | 'tarjani' | 'vitarka' | 'matangi'
  | 'apana_vayu' | 'udana_vayu' | 'samana_vayu' | 'vyana_vayu'

interface MudraData {
  sanskrit: string
  romanized: string
  english: string
  description: string
  benefits: string[]
  element: string
  chakra: string
  accent: string
}

const MUDRAS: Record<MudraId, MudraData> = {
  gyan: {
    sanskrit: 'ज्ञान मुद्रा',
    romanized: 'Jñāna Mudrā',
    english: 'Gesture of Knowledge',
    description:
      'The index finger and thumb form a sacred circle while the other three fingers extend outward. This union of individual consciousness (index) with universal consciousness (thumb) symbolises the highest wisdom — the realisation that self and cosmos are one.',
    benefits: ['Sharpens intellect and memory', 'Calms the mind and reduces anxiety', 'Enhances focus and concentration', 'Awakens spiritual wisdom'],
    element: 'Air · Vāyu',
    chakra: 'Root & Crown',
    accent: '#7B7EC8',
  },
  shuni: {
    sanskrit: 'शूनि मुद्रा',
    romanized: 'Śūni Mudrā',
    english: 'Gesture of Patience',
    description:
      'The middle finger meets the tip of the thumb while the other three fingers remain outstretched. The middle finger embodies Saturn — the great teacher of discipline, responsibility, and perseverance — inviting deep inner patience.',
    benefits: ['Cultivates patience and discernment', 'Purifies thoughts and emotions', 'Develops deep intuition', 'Promotes emotional stability'],
    element: 'Ether · Ākāśa',
    chakra: 'Throat',
    accent: '#9B7EC8',
  },
  prithvi: {
    sanskrit: 'पृथ्वी मुद्रा',
    romanized: 'Pṛthvī Mudrā',
    english: 'Gesture of Earth',
    description:
      'The tip of the ring finger meets the tip of the thumb while the other fingers extend freely. Pṛthvī activates the earth element within the body, instilling a sense of groundedness, stability, and nourishment at the cellular level.',
    benefits: ['Grounds and stabilises energy', 'Builds vitality and physical strength', 'Promotes confidence and self-worth', 'Nourishes tissues and bones'],
    element: 'Earth · Pṛthvī',
    chakra: 'Root',
    accent: '#7AAE78',
  },
  buddhi: {
    sanskrit: 'बुद्धि मुद्रा',
    romanized: 'Buddhi Mudrā',
    english: 'Gesture of Intuition',
    description:
      'The little finger gently touches the tip of the thumb while the other three fingers remain extended. This mudra activates the water element, enhancing mental clarity, clear communication, and the quiet voice of inner knowing.',
    benefits: ['Enhances intuition and clarity', 'Improves communication and expression', 'Balances the water element in the body', 'Stimulates psychic sensitivity'],
    element: 'Water · Jala',
    chakra: 'Sacral',
    accent: '#4A90C8',
  },
  prana: {
    sanskrit: 'प्राण मुद्रा',
    romanized: 'Prāṇa Mudrā',
    english: 'Gesture of Life Force',
    description:
      'The ring and little fingers bend to touch the tip of the thumb while the index and middle fingers point upward like a flame. This powerful mudra awakens dormant life-force energy and strengthens the entire prāṇic body.',
    benefits: ['Activates vital life energy (prāṇa)', 'Boosts immunity and overall vitality', 'Improves eyesight and nervous system', 'Reduces fatigue and restlessness'],
    element: 'Earth & Water',
    chakra: 'Sacral & Root',
    accent: '#5AAE78',
  },
  apana: {
    sanskrit: 'अपान मुद्रा',
    romanized: 'Apāna Mudrā',
    english: 'Gesture of Downward Force',
    description:
      'The middle and ring fingers touch the tip of the thumb while the index and little fingers extend outward. Apāna governs the downward-flowing vital energy associated with elimination, purification, and renewal of the body.',
    benefits: ['Aids digestion and elimination', 'Detoxifies and purifies the body', 'Balances the earth and ether elements', 'Supports reproductive health'],
    element: 'Earth & Ether',
    chakra: 'Root',
    accent: '#5AAE9A',
  },
  vayu: {
    sanskrit: 'वायु मुद्रा',
    romanized: 'Vāyu Mudrā',
    english: 'Gesture of Air',
    description:
      'The index finger folds to rest at the mound of the thumb, which lightly presses upon it, while the remaining three fingers extend gently. This reduces excess air in the body, calming the restless, anxious mind.',
    benefits: ['Reduces excess air in the body', 'Relieves joint pain and arthritis', 'Calms anxiety and nervous restlessness', 'Helps with gas and chest discomfort'],
    element: 'Air · Vāyu',
    chakra: 'Heart',
    accent: '#8A9EAA',
  },
  dhyana: {
    sanskrit: 'ध्यान मुद्रा',
    romanized: 'Dhyāna Mudrā',
    english: 'Gesture of Meditation',
    description:
      'An open, receptive hand with all fingers gently extended and at ease. This gesture of complete openness invites the divine, representing readiness to receive wisdom and the willingness to surrender fully to the present moment.',
    benefits: ['Deepens meditative awareness', 'Opens the mind and heart to stillness', 'Cultivates profound inner peace', 'Enhances presence and mindfulness'],
    element: 'All Elements',
    chakra: 'Crown',
    accent: '#C87B8A',
  },
  surya: {
    sanskrit: 'सूर्य मुद्रा',
    romanized: 'Sūrya Mudrā',
    english: 'Gesture of the Sun',
    description:
      'The ring finger folds down to touch the base of the thumb, which gently presses over it, while the other fingers remain extended. This mudra channels solar energy and the fire element, igniting inner radiance and the digestive fire.',
    benefits: ['Increases energy and metabolic fire', 'Stimulates digestion and weight balance', 'Reduces lethargy and heaviness', 'Improves body temperature and warmth'],
    element: 'Fire · Agni',
    chakra: 'Solar Plexus',
    accent: '#D4823A',
  },
  mushti: {
    sanskrit: 'मुष्टि मुद्रा',
    romanized: 'Muṣṭi Mudrā',
    english: 'Gesture of the Fist',
    description:
      'All four fingers curl firmly into the palm, forming a closed fist, with the thumb resting across the outside of the knuckles. This mudra is a powerful seal of inner strength, courage, and contained energy.',
    benefits: ['Builds inner strength and willpower', 'Stimulates the liver and stomach', 'Relieves tension and suppressed emotions', 'Grounds scattered energy'],
    element: 'Earth · Pṛthvī',
    chakra: 'Root',
    accent: '#8A8AAA',
  },
  linga: {
    sanskrit: 'लिंग मुद्रा',
    romanized: 'Liṅga Mudrā',
    english: 'Gesture of the Pillar',
    description:
      'All four fingers curl into the fist while the thumb stands freely upright, like a pillar or flame. This mudra strengthens the fire element within, generates warmth and heat, and is said to awaken the prāṇic energy of Śiva.',
    benefits: ['Generates internal heat and warmth', 'Strengthens the immune system', 'Clears respiratory congestion', 'Activates fire element in the body'],
    element: 'Fire · Agni',
    chakra: 'Solar Plexus',
    accent: '#C8922A',
  },
  karana: {
    sanskrit: 'कारण मुद्रा',
    romanized: 'Kāraṇa Mudrā',
    english: 'Gesture of Warding',
    description:
      'The index and little fingers extend upward while the middle and ring fingers curl inward, held by the thumb. This protective gesture is used to dispel negativity and obstacles, and is a revered symbol of spiritual protection in Tantric traditions.',
    benefits: ['Dispels negative energy and obstacles', 'Strengthens personal energetic boundaries', 'Builds focus and mental clarity', 'Used in ritual protection practices'],
    element: 'Ether & Air',
    chakra: 'Third Eye',
    accent: '#6B5EC8',
  },
  chinmaya: {
    sanskrit: 'चिन्मय मुद्रा',
    romanized: 'Cinmaya Mudrā',
    english: 'Gesture of Manifest Consciousness',
    description:
      'The index finger and thumb form a circle while the middle, ring, and little fingers curl into a fist. This mudra represents consciousness taking form — the unmanifest becoming manifest — and channels prāṇa into the abdominal region.',
    benefits: ['Activates the solar plexus region', 'Improves digestion and gut health', 'Channels prāṇa into the lower body', 'Bridges manifest and unmanifest awareness'],
    element: 'Fire & Earth',
    chakra: 'Solar Plexus',
    accent: '#B87EC8',
  },
  kubera: {
    sanskrit: 'कुबेर मुद्रा',
    romanized: 'Kubera Mudrā',
    english: 'Gesture of Abundance',
    description:
      'The index finger, middle finger, and thumb come together to form a three-pointed connection, while the ring and little fingers curl into the palm. Named after Kubera, the deity of wealth, this mudra amplifies focus and attracts prosperity.',
    benefits: ['Attracts abundance and prosperity', 'Intensifies intentions and desires', 'Strengthens focus and determination', 'Balances the five elements of the hand'],
    element: 'Earth & Fire',
    chakra: 'Solar Plexus',
    accent: '#5A90B0',
  },
  mrigi: {
    sanskrit: 'मृगी मुद्रā',
    romanized: 'Mṛgī Mudrā',
    english: 'Gesture of the Deer',
    description:
      'The index finger extends freely upward like a deer\'s lifted head, while the middle, ring, and little fingers curl gently toward the thumb. This elegant mudra embodies the grace, alertness, and gentle nature of a deer in stillness.',
    benefits: ['Heightens alertness and awareness', 'Cultivates grace and gentle presence', 'Opens the heart to sensitivity', 'Traditionally used in pranayama practice'],
    element: 'Air & Ether',
    chakra: 'Heart & Throat',
    accent: '#5A8A5A',
  },
  hamsasya: {
    sanskrit: 'हंसास्य मुद्रा',
    romanized: 'Haṃsāsya Mudrā',
    english: 'Gesture of the Swan\'s Beak',
    description:
      'The index, middle, and ring fingers gather to touch the tip of the thumb in a swan-beak shape, while the little finger extends gracefully outward. This refined gesture mimics the elegant beak of the Haṃsa — the sacred swan of consciousness.',
    benefits: ['Refines artistic expression and creativity', 'Enhances grace and subtle awareness', 'Supports concentration in fine-motor tasks', 'Purifies the throat and speech center'],
    element: 'Water & Ether',
    chakra: 'Throat',
    accent: '#7A9AB8',
  },
  mukula: {
    sanskrit: 'मुकुला मुद्रā',
    romanized: 'Mukulā Mudrā',
    english: 'Gesture of the Flower Bud',
    description:
      'All four fingertips draw inward to touch the tip of the thumb, forming a closed beak or unopened lotus bud. This mudra draws concentrated prāṇic energy to any area of the body where healing is needed, like sunlight focused through a lens.',
    benefits: ['Concentrates healing prāṇa to a specific area', 'Supports cellular repair and regeneration', 'Calms overactive organ systems', 'Used in yogic healing touch practices'],
    element: 'All Five Elements',
    chakra: 'All Centers',
    accent: '#C87898',
  },
  tarjani: {
    sanskrit: 'तर्जनी मुद्रा',
    romanized: 'Tarjanī Mudrā',
    english: 'Gesture of Warning',
    description:
      'The index finger extends firmly upward while all other fingers and the thumb curl inward. Tarjanī is a commanding gesture of direction, authority, and focused intention — pointing toward a single truth or calling attention to what matters.',
    benefits: ['Builds focused willpower and direction', 'Strengthens the index finger channel (Air)', 'Clears mental fog and indecision', 'Channels assertive, purposeful energy'],
    element: 'Air · Vāyu',
    chakra: 'Third Eye',
    accent: '#7A9E6E',
  },
  vitarka: {
    sanskrit: 'वितर्क मुद्रā',
    romanized: 'Vitarka Mudrā',
    english: 'Gesture of Teaching',
    description:
      'The index and middle fingers extend upward together while the ring and little fingers curve inward, held at the palm. The thumb rests free. This teaching gesture, seen across Buddhist and Hindu iconography, transmits wisdom, blessing, and spiritual instruction.',
    benefits: ['Opens the flow of wisdom and teaching', 'Enhances clarity in communication', 'Supports learning and intellectual inquiry', 'Blesses and transmits positive intention'],
    element: 'Air & Ether',
    chakra: 'Throat & Third Eye',
    accent: '#5A8EC8',
  },
  matangi: {
    sanskrit: 'मातंगी मुद्रा',
    romanized: 'Mātaṅgī Mudrā',
    english: 'Gesture of the Matangi Goddess',
    description:
      'The middle finger extends alone while all other fingers and the thumb curl inward. This mudra is sacred to Mātaṅgī, goddess of the arts, speech, and inner harmony. It is said to harmonise all bodily energies and empower creative expression.',
    benefits: ['Harmonises all five prāṇic energies', 'Supports creative expression and artistry', 'Strengthens the throat and voice', 'Aligns the heart and mind in unity'],
    element: 'Ether · Ākāśa',
    chakra: 'Heart & Throat',
    accent: '#6A8E6A',
  },
  apana_vayu: {
    sanskrit: 'अपान वायु मुद्रा',
    romanized: 'Apāna Vāyu Mudrā',
    english: 'Gesture of Vital Downward Air',
    description:
      'The index finger curls to touch the base of the thumb, the middle and ring fingers touch the thumb tip, and the little finger extends outward. Also known as Mṛtasañjīvanī — "the life-restoring gesture" — this mudra is considered one of the most potent heart-supporting mudras in Āyurveda.',
    benefits: ['Strengthens and supports the heart', 'Balances vāta and pitta energies', 'Calms palpitations and breathlessness', 'Relieves chest tension and anxiety'],
    element: 'Earth, Air & Ether',
    chakra: 'Heart',
    accent: '#4A8E8E',
  },
  udana_vayu: {
    sanskrit: 'उदान वायु मुद्रा',
    romanized: 'Udāna Vāyu Mudrā',
    english: 'Gesture of Upward Life-Force',
    description:
      'The index finger and thumb form a circle, the little finger extends upward, and the middle and ring fingers curl into the palm. Udāna is the upward-moving prāṇic current governing speech, self-expression, and the ascent of consciousness toward liberation.',
    benefits: ['Strengthens the throat and voice', 'Supports upward prāṇic movement', 'Enhances spiritual aspiration', 'Aids self-expression and communication'],
    element: 'Ether & Air',
    chakra: 'Throat & Crown',
    accent: '#9A7AB8',
  },
  samana_vayu: {
    sanskrit: 'समान वायु मुद्रा',
    romanized: 'Samāna Vāyu Mudrā',
    english: 'Gesture of Equalising Life-Force',
    description:
      'The middle finger and thumb touch, the index and little fingers extend outward, and the ring finger curls inward. Samāna is the balancing prāṇic force that digests food, impressions, and experience — distributing nourishment equally throughout the body.',
    benefits: ['Balances and centres the body\'s energies', 'Supports digestion of food and experience', 'Harmonises all five prāṇic currents', 'Promotes equanimity and inner balance'],
    element: 'Fire & Earth',
    chakra: 'Solar Plexus',
    accent: '#B87888',
  },
  vyana_vayu: {
    sanskrit: 'व्यान वायु मुद्रा',
    romanized: 'Vyāna Vāyu Mudrā',
    english: 'Gesture of All-Pervading Life-Force',
    description:
      'The ring finger and thumb touch, the index and middle fingers extend outward, and the little finger curls inward. Vyāna is the expansive prāṇic current that pervades every cell — governing circulation, coordination, and the flow of energy through the entire body.',
    benefits: ['Improves circulation and lymph flow', 'Coordinates body-wide energy distribution', 'Supports the nervous and cardiovascular systems', 'Cultivates a sense of expansive wholeness'],
    element: 'Water & Air',
    chakra: 'Heart & Sacral',
    accent: '#5A7AB0',
  },
}

// Compact guide with hand-position hints
const MUDRA_GUIDE: { id: MudraId; hint: string }[] = [
  { id: 'gyan',       hint: 'Index + thumb circle, others out' },
  { id: 'shuni',      hint: 'Middle + thumb circle, others out' },
  { id: 'prithvi',    hint: 'Ring tip + thumb tip, others out' },
  { id: 'buddhi',     hint: 'Pinky + thumb circle, others out' },
  { id: 'prana',      hint: 'Ring & pinky touch thumb, index & middle up' },
  { id: 'apana',      hint: 'Middle & ring touch thumb, index & pinky up' },
  { id: 'vayu',       hint: 'Index curled to thumb base, others extended' },
  { id: 'dhyana',     hint: 'All fingers open and extended' },
  { id: 'surya',      hint: 'Ring folded to thumb base, others extended' },
  { id: 'mushti',     hint: 'Full fist, thumb across knuckles' },
  { id: 'linga',      hint: 'Fist with thumb pointing straight up' },
  { id: 'karana',     hint: 'Index + pinky up, middle + ring curled' },
  { id: 'chinmaya',   hint: 'Index + thumb circle, others in fist' },
  { id: 'kubera',     hint: 'Index + middle + thumb pinch, others curled' },
  { id: 'mrigi',      hint: 'Index points up, others curl to thumb' },
  { id: 'hamsasya',   hint: 'Index + middle + ring to thumb, pinky out' },
  { id: 'mukula',     hint: 'All four fingertips gather to thumb' },
  { id: 'tarjani',    hint: 'Index only extended, others curled' },
  { id: 'vitarka',    hint: 'Index + middle up, ring + pinky curled' },
  { id: 'matangi',    hint: 'Middle only extended, others curled' },
  { id: 'apana_vayu', hint: 'Index curled, middle + ring touch thumb, pinky out' },
  { id: 'udana_vayu', hint: 'Index + thumb circle, pinky out, others curled' },
  { id: 'samana_vayu',hint: 'Middle + thumb, index + pinky out, ring curled' },
  { id: 'vyana_vayu', hint: 'Ring + thumb, index + middle out, pinky curled' },
]

const HAND_CONNECTIONS: [number, number][] = [
  [0, 1], [1, 2], [2, 3], [3, 4],
  [0, 5], [5, 6], [6, 7], [7, 8],
  [0, 9], [9, 10], [10, 11], [11, 12],
  [0, 13], [13, 14], [14, 15], [15, 16],
  [0, 17], [17, 18], [18, 19], [19, 20],
  [5, 9], [9, 13], [13, 17], [0, 17],
]

interface Lm { x: number; y: number; z: number }

function dist(a: Lm, b: Lm) {
  return Math.sqrt((a.x - b.x) ** 2 + (a.y - b.y) ** 2 + (a.z - b.z) ** 2)
}

// Wrist-to-tip vs wrist-to-pip: if tip is farther from wrist than pip → extended
function isExtended(lms: Lm[], tipIdx: number, pipIdx: number): boolean {
  const w = lms[0]
  return dist(w, lms[tipIdx]) > dist(w, lms[pipIdx]) * 0.88
}

// Thumb pointing up: thumb tip clearly above index MCP
function isThumbUp(lms: Lm[]): boolean {
  return lms[4].y < lms[5].y - 0.05
}

function classifyMudra(lms: Lm[]): MudraId | null {
  const T = 0.075
  const thumb = lms[4]

  // Which fingertips are close to the thumb tip?
  const it = dist(lms[8], thumb) < T    // index
  const mt = dist(lms[12], thumb) < T   // middle
  const rt = dist(lms[16], thumb) < T   // ring
  const pt = dist(lms[20], thumb) < T   // pinky

  // Is each finger extended (and not touching thumb)?
  const ie = !it && isExtended(lms, 8, 6)
  const me = !mt && isExtended(lms, 12, 10)
  const re = !rt && isExtended(lms, 16, 14)
  const pe = !pt && isExtended(lms, 20, 18)

  // ── 4-finger contact ─────────────────────────────────
  if (it && mt && rt && pt) return 'mukula'

  // ── 3-finger contact ─────────────────────────────────
  if (!it && mt && rt && pt && ie) return 'mrigi'
  if (it && mt && rt && !pt && pe) return 'hamsasya'

  // ── 2-finger contact ─────────────────────────────────
  if (!it && !mt && rt && pt && ie && me) return 'prana'
  // Apana Vayu: index curled (not extended), middle+ring touch thumb, pinky out
  if (!it && mt && rt && !pt && !ie && pe) return 'apana_vayu'
  if (!it && mt && rt && !pt && ie && pe) return 'apana'
  if (it && mt && !rt && !pt && !re && !pe) return 'kubera'

  // ── 1-finger contact ─────────────────────────────────
  if (it && !mt && !rt && !pt) {
    if (me && re && pe)      return 'gyan'
    if (!me && !re && pe)    return 'udana_vayu'
    if (!me && !re && !pe)   return 'chinmaya'
  }
  if (!it && mt && !rt && !pt) {
    if (ie && re && pe)      return 'shuni'
    if (ie && !re && pe)     return 'samana_vayu'
  }
  if (!it && !mt && rt && !pt) {
    if (ie && me && pe)      return 'prithvi'
    if (ie && me && !pe)     return 'vyana_vayu'
  }
  if (!it && !mt && !rt && pt && ie && me && re) return 'buddhi'

  // ── No thumb contact ──────────────────────────────────
  if (!it && !mt && !rt && !pt) {
    if ( ie &&  me &&  re &&  pe) return 'dhyana'
    if (!ie &&  me &&  re &&  pe) return 'vayu'
    if ( ie &&  me && !re &&  pe) return 'surya'    // ring folded to base, others extended
    if ( ie && !me && !re &&  pe) return 'karana'
    if ( ie &&  me && !re && !pe) return 'vitarka'
    if ( ie && !me && !re && !pe) return 'tarjani'
    if (!ie &&  me && !re && !pe) return 'matangi'
    if (!ie && !me && !re && !pe) return isThumbUp(lms) ? 'linga' : 'mushti'
  }

  return null
}

function drawHand(
  ctx: CanvasRenderingContext2D,
  w: number, h: number,
  lms: Lm[],
  accent: string,
  active: boolean,
) {
  ctx.save()
  ctx.strokeStyle = accent + (active ? 'EE' : '88')
  ctx.lineWidth = active ? 2.5 : 1.8
  ctx.lineCap = 'round'

  for (const [i, j] of HAND_CONNECTIONS) {
    ctx.beginPath()
    ctx.moveTo(lms[i].x * w, lms[i].y * h)
    ctx.lineTo(lms[j].x * w, lms[j].y * h)
    ctx.stroke()
  }

  const alpha = active ? 0.9 : 0.55
  for (let i = 0; i < lms.length; i++) {
    const isTip = [4, 8, 12, 16, 20].includes(i)
    const r = isTip ? (active ? 6 : 4) : (active ? 3.5 : 2.5)
    ctx.beginPath()
    ctx.arc(lms[i].x * w, lms[i].y * h, r, 0, Math.PI * 2)
    ctx.fillStyle = isTip
      ? accent + (active ? 'FF' : 'AA')
      : '#ffffff' + Math.round(alpha * 255).toString(16).padStart(2, '0')
    ctx.fill()
    if (isTip) {
      ctx.strokeStyle = '#ffffff88'; ctx.lineWidth = 1; ctx.stroke()
    }
  }
  ctx.restore()
}

export default function MudraDetector() {
  const videoRef = useRef<HTMLVideoElement>(null)
  const canvasRef = useRef<HTMLCanvasElement>(null)
  const hlRef = useRef<{
    detectForVideo: (v: HTMLVideoElement, t: number) => { landmarks?: Lm[][] }
    close: () => void
  } | null>(null)
  const animRef   = useRef<number>(0)
  const streamRef = useRef<MediaStream | null>(null)
  const bufRef    = useRef<(MudraId | null)[]>([])

  const [status, setStatus]           = useState<'loading' | 'ready' | 'error'>('loading')
  const [errorMsg, setErrorMsg]       = useState('')
  const [detectedMudra, setDetectedMudra] = useState<MudraId | null>(null)
  const [handVisible, setHandVisible] = useState(false)

  useEffect(() => {
    let cancelled = false
    async function init() {
      try {
        const { HandLandmarker, FilesetResolver } = await import('@mediapipe/tasks-vision')
        if (cancelled) return

        const vision = await FilesetResolver.forVisionTasks(
          'https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision@0.10.35/wasm',
        )
        if (cancelled) return

        hlRef.current = await HandLandmarker.createFromOptions(vision, {
          baseOptions: {
            modelAssetPath:
              'https://storage.googleapis.com/mediapipe-models/hand_landmarker/hand_landmarker/float16/1/hand_landmarker.task',
            delegate: 'GPU',
          },
          runningMode: 'VIDEO',
          numHands: 1,
        })
        if (cancelled) return

        const stream = await navigator.mediaDevices.getUserMedia({
          video: { width: { ideal: 640 }, height: { ideal: 480 }, facingMode: 'user' },
        })
        if (cancelled) { stream.getTracks().forEach(t => t.stop()); return }

        streamRef.current = stream
        const video = videoRef.current!
        video.srcObject = stream
        await new Promise<void>(resolve => { video.onloadedmetadata = () => resolve() })
        if (cancelled) return
        await video.play()

        if (canvasRef.current) {
          canvasRef.current.width  = video.videoWidth
          canvasRef.current.height = video.videoHeight
        }
        setStatus('ready')
      } catch (e: unknown) {
        if (!cancelled) {
          setErrorMsg(e instanceof Error ? e.message : 'Could not start camera or MediaPipe')
          setStatus('error')
        }
      }
    }
    init()
    return () => {
      cancelled = true
      cancelAnimationFrame(animRef.current)
      streamRef.current?.getTracks().forEach(t => t.stop())
      hlRef.current?.close()
    }
  }, [])

  const runDetection = useCallback(() => {
    const video  = videoRef.current
    const canvas = canvasRef.current
    const hl     = hlRef.current
    if (!video || !canvas || !hl || video.readyState < 2) {
      animRef.current = requestAnimationFrame(runDetection); return
    }

    const results = hl.detectForVideo(video, performance.now())
    const ctx = canvas.getContext('2d')!
    ctx.clearRect(0, 0, canvas.width, canvas.height)

    let detected: MudraId | null = null
    const hasHand = (results.landmarks?.length ?? 0) > 0

    if (hasHand && results.landmarks) {
      const lms    = results.landmarks[0]
      detected     = classifyMudra(lms)
      const accent = detected ? MUDRAS[detected].accent : '#A78BCA'
      drawHand(ctx, canvas.width, canvas.height, lms, accent, detected !== null)
    }

    setHandVisible(hasHand)

    bufRef.current.push(detected)
    if (bufRef.current.length > 24) bufRef.current.shift()

    if (bufRef.current.length >= 20) {
      const counts: Record<string, number> = {}
      for (const m of bufRef.current) if (m) counts[m] = (counts[m] || 0) + 1
      const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]
      if (top && top[1] >= 13)                                    setDetectedMudra(top[0] as MudraId)
      else if (bufRef.current.filter(m => !m).length >= 14)       setDetectedMudra(null)
    }

    animRef.current = requestAnimationFrame(runDetection)
  }, [])

  useEffect(() => {
    if (status === 'ready') {
      animRef.current = requestAnimationFrame(runDetection)
      return () => cancelAnimationFrame(animRef.current)
    }
  }, [status, runDetection])

  const mudra = detectedMudra ? MUDRAS[detectedMudra] : null

  return (
    <div className="mudra-root">
      <div className="bg-petal petal-1" />
      <div className="bg-petal petal-2" />
      <div className="bg-petal petal-3" />

      <header className="mudra-header">
        <div className="om-symbol">ॐ</div>
        <div>
          <h1 className="mudra-title">Mudra Vision</h1>
          <p className="mudra-subtitle">Discover the Sacred Hand Gestures of Yoga</p>
        </div>
      </header>

      <main className="mudra-main">
        {/* Camera */}
        <div className="camera-panel">
          <div className="camera-frame">
            {status === 'loading' && (
              <div className="camera-overlay">
                <div className="lotus-spinner"><span>🪷</span></div>
                <p className="loading-text">Awakening vision…</p>
              </div>
            )}
            {status === 'error' && (
              <div className="camera-overlay">
                <p className="error-icon">🕊️</p>
                <p className="error-title">Camera unavailable</p>
                <p className="error-msg">{errorMsg}</p>
              </div>
            )}
            <div className="video-wrapper" style={{ display: status === 'ready' ? 'block' : 'none' }}>
              <video ref={videoRef} className="cam-video" muted playsInline />
              <canvas ref={canvasRef} className="cam-canvas" />
            </div>
          </div>

          <div className="status-bar">
            <span className={`status-dot ${handVisible ? 'dot-active' : 'dot-idle'}`} />
            <span className="status-text">
              {status === 'loading' ? 'Loading MediaPipe…'
                : status === 'error' ? 'Camera error'
                : handVisible
                  ? detectedMudra
                    ? `✦ ${MUDRAS[detectedMudra].romanized} recognized`
                    : 'Hand detected — forming a mudra…'
                  : 'Show your hand to the camera'}
            </span>
          </div>
        </div>

        {/* Info */}
        <div className="info-panel">
          {mudra ? (
            <div key={detectedMudra} className="mudra-card animate-fade-slide">
              <div className="mudra-card-accent" style={{ background: mudra.accent }} />
              <div className="mudra-card-inner">
                <p className="mudra-sanskrit">{mudra.sanskrit}</p>
                <p className="mudra-romanized">{mudra.romanized}</p>
                <h2 className="mudra-english">{mudra.english}</h2>
                <div className="badge-row">
                  <div className="element-badge" style={{ borderColor: mudra.accent + '66', color: mudra.accent }}>
                    <span className="element-icon">✦</span>{mudra.element}
                  </div>
                  <div className="chakra-badge" style={{ borderColor: mudra.accent + '44', color: mudra.accent + 'BB' }}>
                    {mudra.chakra}
                  </div>
                </div>
                <p className="mudra-description">{mudra.description}</p>
                <div className="benefits-section">
                  <h3 className="benefits-title">Benefits</h3>
                  <ul className="benefits-list">
                    {mudra.benefits.map((b, i) => (
                      <li key={i} className="benefit-item">
                        <span className="benefit-dot" style={{ background: mudra.accent }} />
                        {b}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>
          ) : (
            <div className="guide-card animate-fade-slide">
              <p className="guide-om">ॐ</p>
              <h2 className="guide-title">Form a Mudra</h2>
              <p className="guide-sub">
                Hold your hand clearly in view and shape one of these 24 sacred gestures
              </p>
              <div className="guide-grid">
                {MUDRA_GUIDE.map(({ id, hint }) => (
                  <div key={id} className="guide-item">
                    <span className="guide-dot" style={{ background: MUDRAS[id].accent }} />
                    <div>
                      <span className="guide-name">{MUDRAS[id].romanized}</span>
                      <br />
                      <span className="guide-hint">{hint}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </main>

      <footer className="mudra-footer">
        <p>Hold each gesture steady for a moment · 24 mudras recognized</p>
      </footer>
    </div>
  )
}
