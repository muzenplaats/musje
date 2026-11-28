

export function guessTitleAndCreator(el, head) {
  el.actContent({
    'credit-words': cel => {
      switch (cel.getAttr('justify')) {
        case 'center': head.title = head.title || cel.content; break
        case 'right': head.composer = head.composer || cel.content; break
        case 'left': head.lyricist = head.lyricist || cel.content; break
      }
    }
  })
}


export function makePartHead(el) {
  const parts = []

  el.actContent({
    'score-part': cel => {
      const part = { name: 'part', head: { name: 'part-head' } }

      cel.actContent({
        'part-name': gcel => { part.head.partName = gcel.content },
        'part-abbreviation': gcel => { part.head.abbreviation = gcel.content },
        'midi-instrument': gcel => {
          const midi = part.head.midi = {}
          gcel.actContent({
            'midi-channel': ggcel => { midi.channel = +ggcel.content },
            'midi-program': ggcel => { midi.program = +ggcel.content },
            volume: ggcel => { midi.volume = +ggcel.content },
            pan: ggcel => { midi.pan = +ggcel.content }
          })
        }
      })

      parts.push(part)
    }
  })

  return parts
}

function makeClef(el) {
  const result = { name: 'clef' }

  el.actContent({
    sign: cel => { 
      result.sign = cel.content 
    },
    line: cel => { 
      result.line = +cel.content 
    }
  })

  return result
}

function makeKey(el) {
  const result = { name: 'key' }

  el.actContent({
    fifths: cel => { 
      result.fifths = +cel.content 
    },
    mode: cel => { 
      result.mode= cel.content 
    }
  })

  return result
}

function makeTime(el) {
  const result = { name: 'time' }

  el.actContent({
    beats: cel => { 
      result.beats = +cel.content 
    },
    'beat-type': cel => { 
      result.beatType = +cel.content 
    }
  })

  return result
}


export function makeAttributes(el) {
  const result = {}

  el.actContent({
    divisions: cel => { 
      result.divisions = +cel.content 
    },
    clef: cel => { 
      result.clefs = result.clefs || []; 
      result.clefs.push(makeClef(cel)) 
    },
    key: cel => { 
      result.key = makeKey(cel) 
    },
    time: cel => { 
      result.time = makeTime(cel) 
    },
    staves: cel => { 
      result.staves = +cel.content 
    }
  })

  return result
}

export function makeBar(el) {
  const bar = { name: 'bar', value: '|' }

  el.actContent({
    'bar-style': cel => {
      switch (cel.content) {
        case 'light-heavy': 
          bar.value = '|]'
          return
        case 'light-light':
          bar.value = '||'
          return
      }
    },
    repeat: cel => {
      switch (cel.getAttr('direction')) {
        case 'forward': 
          bar.value = '|:'
          return
        case 'backward': 
          bar.value = ':|'
          return
      }
    }
  })

  return bar
}


export function makeArticulations(el) {
  const result = []

  el.actContent({
    staccato: cel => result.push(cel.elName)
  })

  return result
}

export function makeLyric(el) {
  const lyric = {}

  el.actContent({
    syllabic: cel => lyric.syllabic = cel.content,
    text: cel => lyric.text = cel.content
  })

  return lyric
}

export function makeTimeModification(el) {
  const mod = {}

  el.actContent({
    'actual-notes': cel => { mod.actual = +cel.content },
    'normal-notes': cel => { mod.normal = +cel.content }
  })

  return mod
}

export function mergeChord(base, note) {
  if (base.name === 'note') {
    base.name = 'chord'
    base.pitches = [base.pitch]
    delete base.pitch
  }

  base.pitches.push(note.pitch)
}

const STEP_CONVERT = { 
  C: 1, D: 2, E: 3, F: 4, G: 5, A: 6, B: 7 
}

export function makePitch(el) {
  const pitch = { name: 'pitch', accidental: '' }

  el.actContent({
    step: el => { pitch.step = STEP_CONVERT[el.content] },
    alter: el => { pitch.alter = +el.content },
    octave: el => { pitch.octave = el.content - 4 }
  })

  return pitch
}
