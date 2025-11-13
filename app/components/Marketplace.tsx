"use client";
import React, { useEffect, useState } from "react";
import { listAds, createAd, updateAd, deleteAd, getUserAds } from "../../lib/db";
import AdCard from "./AdCard";
import CreateAd from "./CreateAd";

function Marketplace() {
  const [ads, setAds] = useState([]);
  const [user, setUser] = useState(null);
  const [editing, setEditing] = useState(null);

  useEffect(() => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
    setAds(listAds());
  }, []);

  const handleCreate = (data) => {
    createAd(data);
    setAds(listAds());
  };

  const handleUpdate = (id, data) => {
    updateAd(id, data);
    setAds(listAds());
    setEditing(null);
  };

  const handleDelete = (id) => {
    deleteAd(id);
    setAds(listAds());
    setEditing(null);
  };

  // ✅ Безопасная проверка
  const myAds = user ? getUserAds(user.username) : [];

  return (
    <div className="market">
      <div className="market-header">
        <h1>Объявления</h1>
        {user && <h3>Ваши объявления ({myAds.length})</h3>}
      </div>
      <CreateAd onCreate={handleCreate} />
      <div className="ad-list">
        {ads.map((ad, index) => (
          <AdCard key={index} ad={ad} onUpdate={handleUpdate} onDelete={handleDelete} />
        ))}
      </div>
    </div>
  );
}

export default Marketplace;
