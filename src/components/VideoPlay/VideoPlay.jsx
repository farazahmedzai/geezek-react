import React, { useRef } from 'react'
import './VideoPlay.css'
import video_play from '../../assets/collage-studen.mp4'

const VideoPlay = ({playState, setPlayState}) => {

      const player = useRef();

    const closePlayer = (e) =>{
      if(e.target === player.current){
        setPlayState(false)
      }
    }

  return (
    <div className={`video-play ${playState?'':'hide'}`}ref={player}  onClick={closePlayer}>
        <video src={video_play} autoPlay muted controls></video>
    </div>
  )
}

export default VideoPlay
