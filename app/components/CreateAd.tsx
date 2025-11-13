"use client";
import React, { useState, useEffect } from "react";

// Тип объявления
export type Ad = {
  id: string | number;
  title: string;
  description: string;
  price: string;
  screenshots: string[];
  owner: string;
  tg?: string;
};

// Пропсы компонента
type CreateAdProps = {
  author?: { username?: string; tg?: string };
  data?: Ad | null;
  edit?: boolean;
  onSubmit?: (ad: Ad) => void;
  onCancel?: () => void;
};

const CreateAd: React.FC<CreateAdProps> = ({
  onSubmit,
  onCancel,
  author,
  edit = false,
  data = null,
}) => {
  const [title, setTitle] = useState<string>(data?.title || "");
  const [description, setDescription] = useState<string>(data?.description || "");
  const [priceValue, setPriceValue] = useState<string>(() => {
    if (!data?.price) return "";
    const parts = data.price.trim().split(" ");
    return parts.slice(0, -1).join(" ") || parts[0] || "";
  });
  const [currency, setCurrency] = useState<string>(() => {
    if (!data?.price) return "USD";
    const parts = data.price.trim().split(" ");
    return parts.slice(-1)[0] || "USD";
  });
  const [screenshots, setScreenshots] = useState<string[]>(data?.screenshots || []);
  const [error, setError] = useState<string>("");

  // Очистка blob URL при размонтировании
  useEffect(() => {
    return () => {
      screenshots.forEach((s) => {
        if (s.startsWith("blob:")) URL.revokeObjectURL(s);
      });
    };
  }, [screenshots]);

  // Загрузка файлов
  const onFiles = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!e.target.files) return;
    const files = Array.from(e.target.files);
    const urls = files.map((f) => URL.createObjectURL(f));
    setScreenshots((prev) => [...prev, ...urls]);
  };

  // Удаление скриншота
  const removeImg = (i: number) => setScreenshots((s) => s.filter((_, idx) => idx !== i));

  // Проверяем, что есть username или tg для владельца, иначе не даем создавать объявление
  const canCreate = !!(author?.username || author?.tg);

  // Отправка формы
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!canCreate) {
      setError("Для создания объявления требуется быть авторизованным пользователем.");
      return;
    }
    if (!title.trim()) return setError("Введите название");
    if (!description.trim()) return setError("Введите описание");
    if (!priceValue.trim()) return setError("Введите цену");

    const ad: Ad = {
      id: data?.id || `ad_${Date.now()}`,
      title: title.trim(),
      description: description.trim(),
      price: `${priceValue.trim()} ${currency}`,
      screenshots,
      owner: author?.username || data?.owner || "unknown",
      tg: author?.tg || data?.tg || "",
    };

    if (typeof onSubmit === "function") {
      onSubmit(ad);
    } else {
      setError("Ошибка: обработчик onSubmit не определен.");
    }
  };

  return (
    <div className="create-card animated">
      <h2>{edit ? "Редактировать объявление" : "Создать объявление"}</h2>
      <form className="form" onSubmit={submit}>
        <label>
          Название
          <input
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            required
            disabled={!canCreate}
          />
        </label>

        <label>
          Описание
          <textarea
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            rows={4}
            required
            disabled={!canCreate}
          />
        </label>

        <label>
          Цена
          <div style={{ display: "flex", gap: 8 }}>
            <input
              value={priceValue}
              onChange={(e) => setPriceValue(e.target.value)}
              required
              style={{ flex: 1 }}
              disabled={!canCreate}
            />
            <select
              value={currency}
              onChange={(e) => setCurrency(e.target.value)}
              disabled={!canCreate}
            >
              <option>USD</option>
              <option>EUR</option>
              <option>RUB</option>
              <option>KZT</option>
              <option>UAH</option>
            </select>
          </div>
        </label>

        <label>
          Скриншоты
          <input
            type="file"
            accept="image/*"
            multiple
            onChange={onFiles}
            disabled={!canCreate}
          />
        </label>

        <div className="thumbs">
          {screenshots.map((s, i) => (
            <div key={i} className="thumb">
              <img src={s} alt={`s${i}`} />
              <button
                type="button"
                className="btn small danger"
                onClick={() => removeImg(i)}
                disabled={!canCreate}
              >
                x
              </button>
            </div>
          ))}
        </div>

        {error && <div className="error">{error}</div>}

        <div className="form-actions">
          <button
            className="btn primary"
            type="submit"
            disabled={!canCreate}
          >
            {edit ? "Сохранить" : "Опубликовать"}
          </button>
          <button
            type="button"
            className="btn ghost"
            onClick={onCancel}
          >
            Отмена
          </button>
        </div>
        {!canCreate && (
          <div className="error" style={{ marginTop: 10 }}>
            Для создания объявления войдите в аккаунт или зарегистрируйтесь.
          </div>
        )}
      </form>
    </div>
  );
};

export default CreateAd;
