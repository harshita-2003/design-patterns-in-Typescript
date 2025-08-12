interface MediaPlayer {
    playAudio() : void;
    playVideo(): void;
}
class WindowMediaPlayer implements MediaPlayer {
    playAudio(): void {
        console.log('playing audio in windowos')
    }

    playVideo(): void {
        console.log('playing video in windowos')
        
    }
}
class MacMediaPlayer implements MediaPlayer {
    playAudio(): void {
        console.log('playing audio in macOs')
    }

    playVideo(): void {
        console.log('playing video in macOs')
        
    }
}


abstract class MediaPlayerAbstraction {
    constructor(protected implementation : MediaPlayer) {};

    abstract playFile() : void ;
}
class AudioPlay extends MediaPlayerAbstraction {
    playFile(): void {
        console.log("Playing Audio File")
        this.implementation.playAudio()
    }
}
class VideoPlay extends MediaPlayerAbstraction {
    playFile(): void {
        console.log("Playing Video File")
        this.implementation.playVideo()
    }
}


// Client Code 
const _window = new WindowMediaPlayer();
const player = new AudioPlay(_window)
player.playFile();


let macosplayer = new VideoPlay(new MacMediaPlayer())
macosplayer.playFile(); 