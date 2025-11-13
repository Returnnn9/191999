"use client";
import React from "react";

declare global {
  interface Window {
    __PUBLIC_PATH__?: string;
  }
}

function AdCard({ ad, canEdit, onEdit, onDelete }) {
  // Путь к публичным ресурсам
  const publicPath =
    typeof window !== "undefined" && (window as any).__PUBLIC_PATH__ ? (window as any).__PUBLIC_PATH__ : "/";
  const defaultImg = `${publicPath}default.png`;

  // Ссылка на Telegram
  const tgLink = ad.tg ? `https://t.me/${ad.tg}` : "#";

  return (
    <div className="card animated-card">
      {/* Медиа */}
      <div
        className="card-media"
        style={{
          backgroundImage: `url(${ad.screenshots && ad.screenshots[0] ? ad.screenshots[0] : defaultImg})`,
        }}
      />

      {/* Тело карточки */}
      <div className="card-body">
        <div className="card-row">
          <h3 className="title">{ad.title}</h3>
          <div className="price">{ad.price}</div>
        </div>

        <p className="desc">{ad.description}</p>

        {/* Действия */}
        <div className="card-actions">
          <a className="btn tg" href={tgLink} target="_blank" rel="noopener noreferrer">
            Написать
          </a>

          {canEdit ? (
            <div className="manage">
              <button className="btn ghost small" onClick={onEdit}>
                Ред.
              </button>
              <button className="btn danger small" onClick={onDelete}>
                Удал.
              </button>
            </div>
          ) : (
            <div className="meta">
              Продавец: @{ad.tg || "unknown"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default AdCard;
