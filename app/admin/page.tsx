"use client";
import React, { useEffect, useState, useMemo } from "react";
import { listAds, updateAd, deleteAd } from "../../lib/db";

// Безопасное чтение переменных окружения с fallback
const ADMIN_LOGIN = process.env.NEXT_PUBLIC_ADMIN_LOGIN || "";
const ADMIN_PASSWORD = process.env.NEXT_PUBLIC_ADMIN_PASSWORD || "";

// Тип объявления
type Ad = {
  id: number;
  title: string;
  description: string;
  author: string;
  [key: string]: any;
};

// Тип редактируемых полей
type EditAdFields = {
  title: string;
  description: string;
  author: string;
  [key: string]: any;
};

function AdminPanel() {
  const [ads, setAds] = useState<Ad[]>([]);
  const [auth, setAuth] = useState(false);
  const [editing, setEditing] = useState<number | null>(null);
  const [form, setForm] = useState({ username: "", password: "" });
  const [editData, setEditData] = useState<EditAdFields>({} as EditAdFields);
  const [searchQuery, setSearchQuery] = useState("");

  // Загружаем объявления при авторизации
  useEffect(() => {
    if (auth) {
      const fetchAds = async () => {
        const data = await listAds();
        setAds(data);
      };
      fetchAds();
    }
  }, [auth]);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (form.username === ADMIN_LOGIN && form.password === ADMIN_PASSWORD) {
      setAuth(true);
    } else {
      alert("Неверный логин или пароль");
    }
  };

  const handleEditClick = (ad: Ad) => {
    setEditing(ad.id);
    setEditData({
      title: ad.title || "",
      description: ad.description || "",
      author: ad.author || "",
    });
  };

  const handleEditChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setEditData({ ...editData, [e.target.name]: e.target.value });
  };

  // Мгновенное обновление конкретного объявления
  const handleUpdate = async (id: number) => {
    await updateAd(id, editData);
    setAds((prevAds) =>
      prevAds.map((ad) =>
        ad.id === id ? { ...ad, ...editData } : ad
      )
    );
    setEditing(null);
  };

  // Мгновенное удаление объявления
  const handleDelete = async (id: number) => {
    if (confirm("Удалить объявление?")) {
      await deleteAd(id);
      setAds((prevAds) => prevAds.filter((ad) => ad.id !== id));
    }
  };

  // Фильтр объявлений по поиску
  const filteredAds = useMemo(() => {
    const q = searchQuery.toLowerCase();
    return ads.filter(
      (ad) =>
        ad.title.toLowerCase().includes(q) ||
        ad.author.toLowerCase().includes(q)
    );
  }, [ads, searchQuery]);

  if (!auth) {
    return (
      <div style={{ maxWidth: 300, margin: "40px auto" }}>
        <h2>Вход в админ-панель</h2>
        <form onSubmit={handleLogin}>
          <input
            type="text"
            placeholder="Логин"
            name="username"
            value={form.username}
            onChange={(e) => setForm({ ...form, username: e.target.value })}
            required
            style={{ width: "100%", marginBottom: 8 }}
          />
          <input
            type="password"
            placeholder="Пароль"
            name="password"
            value={form.password}
            onChange={(e) => setForm({ ...form, password: e.target.value })}
            required
            style={{ width: "100%", marginBottom: 8 }}
          />
          <button type="submit" style={{ width: "100%" }}>
            Войти
          </button>
        </form>
      </div>
    );
  }

  return (
    <div style={{ padding: 40, maxWidth: 900, margin: "0 auto" }}>
      <h1>Админ-панель: объявления</h1>

      {/* Поле поиска */}
      <input
        type="text"
        placeholder="Поиск по заголовку или автору..."
        value={searchQuery}
        onChange={(e) => setSearchQuery(e.target.value)}
        style={{
          width: "100%",
          padding: 8,
          marginTop: 20,
          marginBottom: 20,
          borderRadius: 4,
          border: "1px solid #ccc",
        }}
      />

      <table style={{ width: "100%", borderCollapse: "collapse" }}>
        <thead>
          <tr>
            <th style={{ border: "1px solid #eee", padding: 8 }}>ID</th>
            <th style={{ border: "1px solid #eee", padding: 8 }}>Заголовок</th>
            <th style={{ border: "1px solid #eee", padding: 8 }}>Описание</th>
            <th style={{ border: "1px solid #eee", padding: 8 }}>Автор</th>
            <th style={{ border: "1px solid #eee", padding: 8 }}>Действия</th>
          </tr>
        </thead>
        <tbody>
          {filteredAds.map((ad) =>
            editing === ad.id ? (
              <tr key={ad.id} style={{ background: "#f9f9f9" }}>
                <td style={{ border: "1px solid #eee", padding: 8 }}>{ad.id}</td>
                <td style={{ border: "1px solid #eee", padding: 8 }}>
                  <input
                    name="title"
                    placeholder="Заголовок"
                    value={editData.title}
                    onChange={handleEditChange}
                    style={{ width: "100%" }}
                  />
                </td>
                <td style={{ border: "1px solid #eee", padding: 8 }}>
                  <textarea
                    name="description"
                    placeholder="Описание"
                    value={editData.description}
                    onChange={handleEditChange}
                    style={{ width: "100%" }}
                    rows={2}
                  />
                </td>
                <td style={{ border: "1px solid #eee", padding: 8 }}>
                  <input
                    name="author"
                    placeholder="Автор"
                    value={editData.author}
                    onChange={handleEditChange}
                    style={{ width: "100%" }}
                  />
                </td>
                <td style={{ border: "1px solid #eee", padding: 8 }}>
                  <button onClick={() => handleUpdate(ad.id)} style={{ marginRight: 8 }}>
                    Сохранить
                  </button>
                  <button onClick={() => setEditing(null)}>Отмена</button>
                </td>
              </tr>
            ) : (
              <tr key={ad.id}>
                <td style={{ border: "1px solid #eee", padding: 8 }}>{ad.id}</td>
                <td style={{ border: "1px solid #eee", padding: 8 }}>{ad.title}</td>
                <td style={{ border: "1px solid #eee", padding: 8 }}>{ad.description}</td>
                <td style={{ border: "1px solid #eee", padding: 8 }}>{ad.author}</td>
                <td style={{ border: "1px solid #eee", padding: 8 }}>
                  <button onClick={() => handleEditClick(ad)} style={{ marginRight: 8 }}>
                    Редактировать
                  </button>
                  <button onClick={() => handleDelete(ad.id)}>Удалить</button>
                </td>
              </tr>
            )
          )}
          {filteredAds.length === 0 && (
            <tr>
              <td colSpan={5} style={{ textAlign: "center", padding: 20 }}>
                Объявления не найдены
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}

export default function AdminPage() {
  return <AdminPanel />;
}
