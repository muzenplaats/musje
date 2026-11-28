import Score from './model/Score'
import ScoreLayout from './layout/ScoreLayout'
import scoreElement from './view/scoreElement'
import el from './utils/el'
import { loadText } from './utils/helpers'
import Style from './utils/Style'
import defaultStyle from './layout/default.style'
const style = new Style(defaultStyle).value
import box from './view/box'
import './appElement.css'

import jsonElement from './utils/jsonElement'
import xmlElement from './utils/xmlElement'

import mxlStr from '../dist/scores/musicXml/beethoven6-piano.musicxml'
// import mxlStr from '../dist/scores/musicXml/the-four-seasons-complete.musicxml'
// import mxlStr from '../dist/scores/musicXml/bach-cello-suite-no-1-for-violin.musicxml'
// import mxlStr from '../dist/scores/musicXml/cannon-in-d.musicxml'
// import mxlStr from '../dist/scores/musicXml/reve.musicxml'
// import mxlStr from '../dist/scores/musicXmlStr/helloworld.musicxml'
// import mxlStr from '../dist/scores/musicXmlStr/Reunion.musicXml'

export default function fromMxlElement() {
  const data = el.setData({
    score: {
      get() {
        // console.log('get fromMxl')
        // return Score.fromMxl(mxlStr)
        let score
        // try {
          score = Score.fromMxl(mxlStr); 
          this.error = ''
        // } catch (e) {
        //   score = new Score(); 
        //   this.error = e
        // }
        
        // Tmp
        score.addStyle(`
          score {
            width: 600px
          }
        `)

        return score
      }
    },
    scoreStr: { get() { return '' + this.score } },
    scoreLayout: { get() { return new ScoreLayout(this.score, style) } },
    info: { get() { return this.scoreStr } },
    error: '',
    scoreElement: {
      el() { return this.score.render() }
    },
    // scoreJsonElement: { el() { return jsonElement('score', this.score) } },
    // scoreLayoutJsonElement: {
    //   el() { return jsonElement('scoreLayout', this.scoreLayout) }
    // }
  })

  const main = el.create('div', { style: 'width: 90%; margin: 15px' }, [
    el('h1', { style: 'font-size: 26px' }, 'Musje 123'),

    el('div', { style: 'width: 47%; float: left'}, [
      el('textarea', {
        style: 'width: 100%; height: 100px',
        value: data.$scoreStr
      }),
      el('button', { click: () => data.score.play() }, '>'),
      el('button', { click: () => data.score.pause() }, '||'),
      el('button', { click: () => data.score.stop() }, '[]'),
      el('pre', { style: 'color: #d53' }, data.$error),
      el('pre', { style: 'width: 100%; white-space: pre-wrap' },
                data.$info),
      el('div', data.$scoreJsonElement)
    ]),

    el('div', { style: 'width: 47%; float: left; padding-left: 30px'}, [
      el('div', data.$scoreElement),
      // el('div', data.$scoreLayoutJsonElement)
    ])
  ])

  return main
}
