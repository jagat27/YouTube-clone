import { useState } from "react";
import { useNavigate } from "react-router-dom";
import "./Upload.css";

function Upload() {

    const navigate = useNavigate();

    const [videoName, setVideoName] = useState("");
    const [videoFile, setVideoFile] = useState(null);
    const [message, setMessage] = useState("");
    const [uploading, setUploading] = useState(false);

    function handleFileChange(e) {
        const file = e.target.files[0];

        if (file) {
            setVideoFile(file);

            // Automatically use filename if title is empty
            if (!videoName) {
                setVideoName(file.name.replace(/\.[^/.]+$/, ""));
            }
        }
    }

    async function handleUpload(e) {
        e.preventDefault();

        if (!videoName.trim()) {
            setMessage("Please enter a video name.");
            return;
        }

        if (!videoFile) {
            setMessage("Please select a video.");
            return;
        }

        const formData = new FormData();

        formData.append("video", videoFile);
        formData.append("fileName", videoName);

        try {

            setUploading(true);
            setMessage("");

            const response = await fetch(
                "http://localhost:9876/videostreamingproject/videos/upload",
                {
                    method: "POST",
                    body: formData
                }
            );

            if (!response.ok) {
                throw new Error("Upload failed");
            }

            setMessage("Video uploaded successfully!");

            setVideoName("");
            setVideoFile(null);

            // Reset file input
            document.getElementById("videoFile").value = "";

            setTimeout(() => {
                navigate("/");
            }, 1000);

        } catch (error) {

            console.error(error);
            setMessage("Failed to upload video.");

        } finally {
            setUploading(false);
        }
    }

    return (

        <div className="upload-page">

            <header className="top-bar">

                <div
                    className="logo"
                    onClick={() => navigate("/")}
                >
                    <span className="logo-red">▶</span>
                    <span className="logo-text">VideoStream</span>
                </div>

                <button
                    className="home-button"
                    onClick={() => navigate("/")}
                >
                    Home
                </button>

            </header>


            <main className="upload-container">

                <div className="upload-card">

                    <h1>Upload Video</h1>

                    <p className="upload-description">
                        Upload your video to VideoStream
                    </p>


                    <form onSubmit={handleUpload}>

                        <div className="form-group">

                            <label htmlFor="videoName">
                                Video Name
                            </label>

                            <input
                                id="videoName"
                                type="text"
                                placeholder="Enter video name"
                                value={videoName}
                                onChange={(e) =>
                                    setVideoName(e.target.value)
                                }
                            />

                        </div>


                        <div className="form-group">

                            <label htmlFor="videoFile">
                                Select Video
                            </label>

                            <input
                                id="videoFile"
                                type="file"
                                accept="video/*"
                                onChange={handleFileChange}
                            />

                        </div>


                        {videoFile && (

                            <div className="file-info">

                                <strong>Selected file:</strong>

                                <span>
                                    {videoFile.name}
                                </span>

                                <span>
                                    {(videoFile.size / (1024 * 1024)).toFixed(2)} MB
                                </span>

                            </div>

                        )}


                        <button
                            className="upload-button"
                            type="submit"
                            disabled={uploading}
                        >
                            {uploading ? "Uploading..." : "Upload Video"}
                        </button>


                        {message && (

                            <p className="upload-message">
                                {message}
                            </p>

                        )}

                    </form>

                </div>

            </main>

        </div>
    );
}

export default Upload;