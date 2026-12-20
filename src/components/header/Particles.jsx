import { useEffect, useState } from 'react'
import './particles.scss'
import SKY from '../../assets/images/night-sky.jpg'

const QUOTES = [
    { lines: ['All of your dreams can come true', 'If you have the courage to pursue them'] },
    { lines: ['When people talk, listen completely.', 'Most people never listen.'], author: 'Ernest Hemingway' },
    {
        lines: [
            'One day you will tell your story',
            'of how you overcame',
            'what you went through, and it will be',
            "someone else's survival guide.",
        ],
        author: 'Author unknown',
    },
]

const FIRST_SHOWN_MS = 5000 // matches the .message fade-in delay
const ROTATE_MS = 8000
const FADE_MS = 600

const RotatingQuote = () => {
    const [index, setIndex] = useState(0)
    const [visible, setVisible] = useState(true)

    useEffect(() => {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
        let rotateTimer
        let fadeTimer
        const rotate = () => {
            setVisible(false)
            fadeTimer = setTimeout(() => {
                setIndex((i) => (i + 1) % QUOTES.length)
                setVisible(true)
            }, FADE_MS)
        }
        const startTimer = setTimeout(() => {
            rotate()
            rotateTimer = setInterval(rotate, ROTATE_MS)
        }, FIRST_SHOWN_MS + ROTATE_MS)
        return () => {
            clearTimeout(startTimer)
            clearInterval(rotateTimer)
            clearTimeout(fadeTimer)
        }
    }, [])

    const quote = QUOTES[index]
    return (
        <h5 className="message">
            <span className={`message__quote${visible ? '' : ' message__quote--hidden'}`}>
                {quote.lines.map((line) => (
                    <span className="message__line" key={line}>{line}</span>
                ))}
                {quote.author && <span className="message__author">{quote.author}</span>}
            </span>
        </h5>
    )
}

const Particles = () => {
    return (
            <div className="container__bg"><img className="background" src={SKY} alt="" />
                <RotatingQuote />
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
                <div className="circle-container">
                    <div className="circle" />
                </div>
            </div>
  )
}

export default Particles 
