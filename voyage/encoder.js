// Loaded only when saving a movie. Encode each frame by timestamp instead of
// recording the screen: a slow device can take longer without dropping stops.
import {
  Output,
  Mp4OutputFormat,
  WebMOutputFormat,
  CanvasSource,
  AudioBufferSource,
  BufferTarget,
  canEncodeVideo,
  canEncodeAudio,
} from 'mediabunny'

export async function render(plan, canvas, fps, signal, progress) {
  const video = { width: canvas.width, height: canvas.height, bitrate: 3200000 }
  const sound = { sampleRate: 48000, numberOfChannels: 1, bitrate: 96000 }
  for (const [ext, v, a] of [
    ['mp4', 'avc', 'aac'],
    ['webm', 'vp8', 'opus'],
  ]) {
    if (!(await canEncodeAudio(a, sound)) || !(await canEncodeVideo(v, video))) continue
    const target = new BufferTarget()
    const output = new Output({
      format: ext === 'mp4' ? new Mp4OutputFormat() : new WebMOutputFormat(),
      target,
    })
    const frames = new CanvasSource(canvas, { codec: v, bitrate: video.bitrate, keyFrameInterval: 2 })
    const audio = new AudioBufferSource({ codec: a, bitrate: sound.bitrate })
    output.addVideoTrack(frames, { frameRate: fps })
    output.addAudioTrack(audio)
    output.setMetadataTags({
      title: '环球旅行家 · 旅行回忆',
      description: 'Music credits & licenses https://joei4cm.github.io/DreamGame/voyage/MUSIC.md',
    })
    try {
      await output.start()
      let frame = 0
      for (let i = 0; i < plan.scenes.length; i++) {
        signal.throwIfAborted()
        const layer = await plan.scene(i)
        await audio.add(await plan.music(layer))
        for (let j = 0; j < layer.s.frames; j++) {
          signal.throwIfAborted()
          plan.draw(canvas, layer, j / fps)
          await frames.add(frame / fps, 1 / fps, { keyFrame: j === 0 })
          if (++frame % 5 === 0) progress(frame / plan.frames)
        }
      }
      await output.finalize()
      return new File([target.buffer], '环球旅行家-' + Date.now() + '.' + ext, { type: 'video/' + ext })
    } catch (e) {
      await output.cancel().catch(() => {})
      if (signal.aborted || ext === 'webm') throw e
    }
  }
  throw Error('此浏览器暂时无法编码带音乐的视频，可复制链接分享。')
}
