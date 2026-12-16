import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import "./VideoPlayer.css";

function VideoPlayer() {

    const { id } = useParams();
    const navigate = useNavigate();

    const [video, setVideo] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        async function loadVideo() {

            try {

                const response = await fetch(
                    "http://localhost:9876/videostreamingproject/videos/home"
                );

                if (!response.ok) {
                    throw new Error("Failed to load videos");
                }

                const videos = await response.json();

                const selectedVideo = videos.find(
                    video => Number(video.id) === Number(id)
                );

                if (!selectedVideo) {
                    throw new Error("Video not found");
                }

                console.log("Selected video:", selectedVideo);
                console.log("Video URL:", selectedVideo.videoUrl);

                setVideo(selectedVideo);

            } catch (error) {

                console.error(error);
                setError(error.message);

            } finally {

                setLoading(false);

            }
        }

        loadVideo();

    }, [id]);


    if (loading) {
        return (
            <div className="video-player-page">
                <h2>Loading video...</h2>
            </div>
        );
    }


    if (error) {
        return (
            <div className="video-player-page">
                <h2>{error}</h2>

                <button
                    className="back-button"
                    onClick={() => navigate("/home")}
                >
                    ← Back
                </button>
            </div>
        );
    }


    return (

        <div className="video-player-page">

            <button
                className="back-button"
                onClick={() => navigate("/home")}
            >
                ← Back
            </button>


            <div className="player-container">

                <video
                    className="main-video"
                    controls
                    autoPlay
                    src={video.videoUrl}
                />

                <h1>
                    {video.videoName}
                </h1>

            </div>

        </div>
    );
}

export default VideoPlayer;