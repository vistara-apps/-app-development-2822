import React, { useEffect, useRef } from 'react'

const WaveformVisualizer = ({ isPlaying }) => {
  const canvasRef = useRef(null)
  const animationRef = useRef(null)

  useEffect(() => {
    const canvas = canvasRef.current
    if (!canvas) return

    const ctx = canvas.getContext('2d')
    const width = canvas.width
    const height = canvas.height

    let dataArray = new Array(64).fill(0).map(() => Math.random() * 0.5 + 0.1)

    const draw = () => {
      ctx.clearRect(0, 0, width, height)
      
      const barWidth = width / dataArray.length
      
      dataArray.forEach((value, index) => {
        const barHeight = isPlaying ? value * height * (0.5 + Math.random() * 0.5) : height * 0.1
        const x = index * barWidth
        const y = (height - barHeight) / 2

        // Create gradient
        const gradient = ctx.createLinearGradient(0, y, 0, y + barHeight)
        gradient.addColorStop(0, 'hsl(200, 90%, 55%)')
        gradient.addColorStop(1, 'hsl(220, 80%, 50%)')

        ctx.fillStyle = gradient
        ctx.fillRect(x, y, barWidth - 2, barHeight)
      })

      if (isPlaying) {
        // Update data for animation
        dataArray = dataArray.map(() => Math.random() * 0.8 + 0.2)
      }

      animationRef.current = requestAnimationFrame(draw)
    }

    draw()

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current)
      }
    }
  }, [isPlaying])

  return (
    <div className="bg-bg rounded-lg p-md">
      <canvas
        ref={canvasRef}
        width={600}
        height={120}
        className="w-full h-32 rounded"
      />
    </div>
  )
}

export default WaveformVisualizer