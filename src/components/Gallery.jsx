import { motion } from 'framer-motion'
import { textVariant } from '../utils/motion'
import { styles } from '../styles'
import { useCallback, useEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'

const images = [
    "https://i.imgur.com/bvZs47s.png",
    "https://i.imgur.com/djNYQ74.png",
    "https://i.imgur.com/LxBjKdV.png",
    "https://i.imgur.com/JWFKepM.png",
    "https://i.imgur.com/aQO2WZY.png",
    "https://i.imgur.com/JQX3bY8.png",
    "https://i.imgur.com/MQxJW09.png",
]

// Movement (px) below which a press counts as a tap/click instead of a drag
const CLICK_THRESHOLD = 6

const Lightbox = ({ index, onClose, onPrev, onNext }) => {
    useEffect(() => {
        const onKey = e => {
            if (e.key === 'Escape') onClose()
            else if (e.key === 'ArrowLeft') onPrev()
            else if (e.key === 'ArrowRight') onNext()
        }
        window.addEventListener('keydown', onKey)
        const prevOverflow = document.body.style.overflow
        document.body.style.overflow = 'hidden'
        return () => {
            window.removeEventListener('keydown', onKey)
            document.body.style.overflow = prevOverflow
        }
    }, [onClose, onPrev, onNext])

    const stop = e => e.stopPropagation()

    return createPortal(
        <div className="lightbox" onClick={onClose} role="dialog" aria-modal="true">
            <button className="lightbox-btn lightbox-close" onClick={onClose} aria-label="Close">&times;</button>
            <button className="lightbox-btn lightbox-prev" onClick={e => { stop(e); onPrev() }} aria-label="Previous image">&#8249;</button>
            <img className="lightbox-img" src={images[index]} alt={`Gallery image ${index + 1}`} onClick={stop} />
            <button className="lightbox-btn lightbox-next" onClick={e => { stop(e); onNext() }} aria-label="Next image">&#8250;</button>
            <p className="lightbox-count">{index + 1} / {images.length}</p>
        </div>,
        document.body
    )
}

const Gallery = () => {
    const trackRef = useRef(null)
    const drag = useRef({ active: false, startX: 0, startOffset: 0, offset: 0, moved: false, pointerId: null })
    const [openIndex, setOpenIndex] = useState(null)

    const maxOffset = () => {
        const track = trackRef.current
        return track ? Math.max(track.scrollWidth - track.clientWidth, 0) : 0
    }

    const applyOffset = offset => {
        const track = trackRef.current
        if (!track) return
        const max = maxOffset()
        const clamped = Math.max(Math.min(offset, 0), -max)
        drag.current.offset = clamped
        track.style.transform = `translate(${clamped}px, -50%)`

        // Parallax: shift each image's visible area as the track scrolls
        const progress = max ? -clamped / max : 0
        for (const image of track.getElementsByClassName('image')) {
            image.style.objectPosition = `${100 - progress * 100}% center`
        }
    }

    useEffect(() => {
        // Keep the position valid when the screen size changes
        const onResize = () => applyOffset(drag.current.offset)
        window.addEventListener('resize', onResize)
        return () => window.removeEventListener('resize', onResize)
    }, [])

    const onPointerDown = e => {
        if (e.pointerType === 'mouse' && e.button !== 0) return
        drag.current = { ...drag.current, active: true, startX: e.clientX, startOffset: drag.current.offset, moved: false, pointerId: e.pointerId }
    }

    const onPointerMove = e => {
        const d = drag.current
        if (!d.active || e.pointerId !== d.pointerId) return
        const delta = e.clientX - d.startX
        if (!d.moved && Math.abs(delta) > CLICK_THRESHOLD) {
            d.moved = true
            // Keep receiving events even if the finger/mouse leaves the gallery
            e.currentTarget.setPointerCapture?.(e.pointerId)
        }
        if (d.moved) applyOffset(d.startOffset + delta * 1.5)
    }

    const endDrag = e => {
        const d = drag.current
        if (!d.active || e.pointerId !== d.pointerId) return
        d.active = false
        if (e.currentTarget.hasPointerCapture?.(e.pointerId)) {
            e.currentTarget.releasePointerCapture(e.pointerId)
        }
    }

    const onPointerUp = e => {
        const d = drag.current
        const wasClick = d.active && !d.moved && e.pointerId === d.pointerId
        endDrag(e)
        if (wasClick) {
            const img = e.target.closest?.('.image')
            if (img) setOpenIndex(Number(img.dataset.index))
        }
    }

    const close = useCallback(() => setOpenIndex(null), [])
    const prev = useCallback(() => setOpenIndex(i => (i - 1 + images.length) % images.length), [])
    const next = useCallback(() => setOpenIndex(i => (i + 1) % images.length), [])

    return (
        <div id='wrap'>
            <div id='title'>
                <motion.div variants={textVariant()}>
                    <p className={styles.sectionSubText}>My Work</p>
                    <h2 className={styles.sectionHeadText}>Gallery.</h2>
                </motion.div>
            </div>
            <div id="body">
                <div
                    id="image-track"
                    ref={trackRef}
                    onPointerDown={onPointerDown}
                    onPointerMove={onPointerMove}
                    onPointerUp={onPointerUp}
                    onPointerCancel={endDrag}
                >
                    {images.map((src, i) => (
                        <img
                            key={src}
                            className="image"
                            src={src}
                            data-index={i}
                            alt={`Gallery image ${i + 1}`}
                            draggable="false"
                        />
                    ))}
                </div>
            </div>

            {openIndex !== null && (
                <Lightbox index={openIndex} onClose={close} onPrev={prev} onNext={next} />
            )}
        </div>
    )
}

export default Gallery
