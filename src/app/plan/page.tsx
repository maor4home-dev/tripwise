"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import AppHeader from "../components/AppHeader";

const STORAGE_KEY = "tripwise_plan_trip";

const airports = [
  { code: "TLV", name: "Ben Gurion Airport (נתב״ג)" },
  { code: "BSL", name: "EuroAirport Basel (באזל)" },
  { code: "FRA", name: "Frankfurt Airport (פרנקפורט)" },
  { code: "ZRH", name: "Zurich Airport (ציריך)" },
];

type PlanTripData = {
  from: string;
  to: string;
  departDate: string;
  returnDate: string;
  hotel: string;
};

export default function PlanTripPage() {
  const [from, setFrom] = useState("TLV");
  const [to, setTo] = useState("BSL");
  const [departDate, setDepartDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [hotel, setHotel] = useState("");
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    const saved = localStorage.getItem(STORAGE_KEY);

    if (saved) {
      const data: PlanTripData = JSON.parse(saved);
      setFrom(data.from || "TLV");
      setTo(data.to || "BSL");
      setDepartDate(data.departDate || "");
      setReturnDate(data.returnDate || "");
      setHotel(data.hotel || "");
    }

    setLoaded(true);
  }, []);

  useEffect(() => {
    if (!loaded) return;

    localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ from, to, departDate, returnDate, hotel })
    );
  }, [from, to, departDate, returnDate, hotel, loaded]);

  useEffect(() => {
    if (departDate && returnDate && returnDate < departDate) {
      setReturnDate("");
    }
  }, [departDate, returnDate]);

  const isValid = from && to && departDate && returnDate && hotel.trim().length > 0;

  return (
    <main dir="rtl" className="min-h-screen bg-[#F5F5F7] px-5 pb-10 pt-8">
      <div className="mx-auto max-w-md">
        <AppHeader title="תכנן טיול" backHref="/" />

        <p className="mb-6 text-right text-[#6E6E73]">
          טיסות, תאריכים ומקום לינה
        </p>

        <section className="space-y-4">
          <SelectField label="שדה יציאה" value={from} onChange={setFrom} />
          <SelectField label="שדה נחיתה" value={to} onChange={setTo} />

          <DateField label="תאריך יציאה" value={departDate} onChange={setDepartDate} />

          <DateField
            label="תאריך חזרה"
            value={returnDate}
            onChange={setReturnDate}
            min={departDate}
          />

          <label className="block rounded-3xl bg-white p-4 shadow-sm ring-1 ring-black/5">
            <div className="mb-2 text-sm font-bold">מקום לינה</div>
            <input
              value={hotel}
              onChange={(e) => setHotel(e.target.value)}
              placeholder="שם המלון"
              className="w-full bg-transparent text-right text-lg outline-none"
            />
          </label>
        </section>

        <Link
          href={isValid ? "/routes?mode=select" : "#"}
          className={`mt-6 block w-full rounded-2xl py-4 text-center text-lg font-bold text-white ${
            isValid ? "bg-[#007AFF]" : "pointer-events-none bg-[#C7C7CC]"
          }`}
        >
          המשך לבחירת מסלולים
        </Link>
      </div>
    </main>
  );
}

function SelectField({
  label,
  value,
  onChange,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
}) {
  return (
    <label className="block rounded-3xl bg-white p-4 shadow-sm ring-1 ring-black/5">
      <div className="mb-2 text-sm font-bold">{label}</div>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent text-right text-lg outline-none"
      >
        {airports.map((airport) => (
          <option key={airport.code} value={airport.code}>
            {airport.code} — {airport.name}
          </option>
        ))}
      </select>
    </label>
  );
}

function DateField({
  label,
  value,
  onChange,
  min,
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  min?: string;
}) {
  return (
    <label className="block rounded-3xl bg-white p-4 shadow-sm ring-1 ring-black/5">
      <div className="mb-2 text-sm font-bold">{label}</div>
      <input
        type="date"
        value={value}
        min={min}
        onChange={(e) => onChange(e.target.value)}
        className="w-full bg-transparent text-right text-lg outline-none"
      />
    </label>
  );
}