import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Home.css";
import Navbar from "../components/NavBar";

function Home() {

    const navigate = useNavigate();

    const [videos, setVideos] = useState([]);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState("");

    useEffect(() => {

        async function loadVideos() {

            try {

                const response = await fetch(
                    "http://localhost:9876/videostreamingproject/videos/home"
                );

                if (!response.ok) {
                    throw new Error("Failed to fetch videos");
                }

                const data = await response.json();

                setVideos(data);

            } catch (error) {

                console.error(error);
                setError("Unable to load videos.");

            } finally {

                setLoading(false);

            }
        }

        loadVideos();

    }, []);


function handleVideoClick(video) {

    navigate("/watch/" + video.id);

}


    return (

        <div className="home-page">

            <Navbar />

            <div className="content">

                <aside className="sidebar">

                    <h3>Browse</h3>

                    <a href="/">Home</a>
                    <a href="#">Trending</a>
                    <a href="#">Subscriptions</a>
                    <a href="#">History</a>
                    <a href="#">Watch Later</a>

                </aside>


                <main className="video-grid">

                    {loading && (
                        <p>Loading videos...</p>
                    )}


                    {error && (
                        <p>{error}</p>
                    )}


                    {!loading && !error && videos.length === 0 && (
                        <p>No videos available.</p>
                    )}


                    {!loading && !error && videos.map(video => (

                        <div
                            className="video-card"
                            key={video.id}
                            onClick={() => handleVideoClick(video)}
                        >

                            <div className="video-thumbnail">

                                <video
                                    src={`http://localhost:9876/videostreamingproject${video.videoUrl}`}
                                    preload="metadata"
                                    muted
                                />

                                <div className="play-button">
                                    ▶
                                </div>

                            </div>

                            <h4>
                                {video.videoName}
                            </h4>

                        </div>

                    ))}

                </main>

            </div>

        </div>

    );
}

export default Home;