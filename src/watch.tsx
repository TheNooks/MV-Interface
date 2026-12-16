import React, { useState } from 'react';
import { MundiveoPlayer } from './VideoPlayer';
import './watch.css';

export type VideoComment = {
  id: string;
  user: string;
  avatar: string;
  text: string;
};

export type WatchVideo = {
  id: string | number;
  title: string;
  src: string;
  poster?: string;
  duration: string;
  views: string;
  uploadedAgo: string;
  likesLabel: string;
  commentsCount: number;
  creator: string;
  creatorAvatar: string;
  recommendationReason?: string;
  comments: VideoComment[];
};

type WatchPageProps = {
  video: WatchVideo;
  upNextVideos: WatchVideo[];
  onSelectVideo: (video: WatchVideo) => void;
};

export default function WatchPage({
  video,
  upNextVideos,
  onSelectVideo,
}: WatchPageProps) {
  const [liked, setLiked] = useState(false);
  const [following, setFollowing] = useState(false);
  const [commentText, setCommentText] = useState('');
  const [comments, setComments] = useState<VideoComment[]>(video.comments);
  const [statusMessage, setStatusMessage] = useState('');

  const handleCommentSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = commentText.trim();
    if (!trimmed) return;

    setComments((prev) => [
      {
        id: String(Date.now()),
        user: 'You',
        avatar: video.creatorAvatar,
        text: trimmed,
      },
      ...prev,
    ]);
    setCommentText('');
  };

  const handleShare = () => {
    navigator.clipboard?.writeText(window.location.href).catch(() => {});
    setStatusMessage('Link copied to clipboard.');
  };

  return (
    <main className="watch-layout">
      <div className="watch-primary">
        <div className="watch-player-frame">
          <MundiveoPlayer
            title={video.title}
            src={video.src}
            poster={video.poster}
          />
        </div>

        <h1 className="watch-title">{video.title}</h1>

        <div className="creator-row">
          <img
            src={video.creatorAvatar}
            alt={video.creator}
            className="creator-avatar"
          />
          <span className="creator-name">{video.creator}</span>
          <button
            type="button"
            className={`btn-follow ${following ? 'following' : ''}`}
            aria-pressed={following}
            onClick={() => setFollowing((prev) => !prev)}
          >
            {following ? 'Following' : '+ Follow'}
          </button>
        </div>

        <div className="watch-actions-bar">
          <span className="watch-views-date">
            {video.views} - {video.uploadedAgo}
          </span>

          <div className="watch-action-pills">
            <button
              type="button"
              className={`watch-pill-btn ${liked ? 'active' : ''}`}
              aria-pressed={liked}
              onClick={() => setLiked((prev) => !prev)}
            >
              <span>{liked ? `Liked - ${video.likesLabel}` : `Like the video - ${video.likesLabel}`}</span>
            </button>

            <button
              type="button"
              className="watch-pill-btn"
              onClick={() => document.getElementById('watchCommentInput')?.focus()}
            >
              <span>Comment</span>
            </button>

            <button
              type="button"
              className="watch-pill-btn"
              onClick={handleShare}
            >
              <span>Share</span>
            </button>
          </div>
        </div>

        {statusMessage && (
          <p className="watch-status-msg" role="status" aria-live="polite">
            {statusMessage}
          </p>
        )}

        <section className="comments-panel" aria-label="Comments">
          <h2 className="comments-heading">
            Comments ({video.commentsCount + (comments.length - video.comments.length)})
          </h2>

          <form className="comment-composer" onSubmit={handleCommentSubmit}>
            <label htmlFor="watchCommentInput" className="sr-only">
              Add a public comment
            </label>
            <input
              id="watchCommentInput"
              type="text"
              className="comment-composer-input"
              placeholder="Add a public comment..."
              value={commentText}
              onChange={(e) => setCommentText(e.target.value)}
            />
            <button type="submit" className="btn-post-comment">
              Post
            </button>
          </form>

          <div className="comments-feed">
            {comments.map((item) => (
              <div key={item.id} className="comment-row">
                <img
                  src={item.avatar}
                  alt={item.user}
                  className="comment-avatar"
                />
                <div className="comment-body">
                  <span className="comment-author">{item.user}</span>
                  <p className="comment-text">{item.text}</p>
                </div>
              </div>
            ))}
          </div>
        </section>
      </div>

      <aside className="up-next-sidebar" aria-label="Up next videos">
        <h2 className="up-next-heading">Up next</h2>
        <div className="up-next-list">
          {upNextVideos.map((item) => (
            <button
              key={item.id}
              type="button"
              className="up-next-card"
              onClick={() => onSelectVideo(item)}
            >
              <div className="up-next-thumb-wrap">
                {item.poster && (
                  <img
                    src={item.poster}
                    alt={item.title}
                    className="up-next-thumb"
                    loading="lazy"
                  />
                )}
                <span className="duration-badge">{item.duration}</span>
              </div>
              <div className="up-next-info">
                <h3 className="up-next-title">{item.title}</h3>
                <span className="up-next-views">{item.views}</span>
                {item.recommendationReason && (
                  <span className="up-next-reason">{item.recommendationReason}</span>
                )}
              </div>
            </button>
          ))}
        </div>
      </aside>
    </main>
  );
}