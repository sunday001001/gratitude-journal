"use client";

import { useState, useEffect } from "react";
import JournalForm from "@/components/JournalForm";
import JournalList from "@/components/JournalList";
import { supabase } from "@/lib/supabase";

export default function Home() {
  const [journals, setJournals] = useState([]);
  const [loading, setLoading] = useState(true);

  const fetchJournals = async () => {
    try {
      const { data, error } = await supabase
        .from("journals")
        .select("*")
        .order("created_at", { ascending: false });

      if (error) {
        console.error("Supabase fetch error:", error);
      } else {
        setJournals(data || []);
      }
    } catch (err) {
      console.error("Unexpected error:", err);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchJournals();
  }, []);

  const handleJournalAdded = (newJournal) => {
    // Add new journal to the top of the list
    setJournals([newJournal, ...journals]);
  };

  return (
    <main className="container">
      <div className="text-center mb-8 animate-fade-in">
        <h1 className="page-title">감사일기</h1>
        <p className="page-subtitle mt-4">사소한 감사함이 모여 긍정적인 하루를 만듭니다.</p>
      </div>
      
      <JournalForm onJournalAdded={handleJournalAdded} />
      
      {loading ? (
        <div className="text-center text-muted pulse mt-8">
          <p>내 일기장 불러오는 중...</p>
        </div>
      ) : (
        <JournalList journals={journals} />
      )}
    </main>
  );
}
