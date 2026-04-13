"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function JournalForm({ onJournalAdded }) {
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!content.trim()) return;

    setIsSubmitting(true);

    try {
      // 1. Get AI response from local route
      const aiRes = await fetch("/api/cheer", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ content }),
      });
      const data = await aiRes.json();
      
      const aiResponseText = data.ai_response || "오늘 하루도 멋지게 보내셨군요! 항상 응원합니다.";

      // 2. Save both to Supabase
      const { data: insertedData, error } = await supabase
        .from("journals")
        .insert([{ content, ai_response: aiResponseText }])
        .select()
        .single();

      if (error) {
         console.error("Supabase Error:", error);
         throw error;
      }

      // 3. Clear form and refresh list
      setContent("");
      if (onJournalAdded && insertedData) {
        onJournalAdded(insertedData);
      }

    } catch (err) {
      console.error("Error submitting journal:", err);
      // alert("일기를 저장하는 중 오류가 발생했습니다. (Supabase 연결 또는 테이블 설정을 확인해주세요.)");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="glass mb-8 animate-fade-in delay-100" style={{ padding: "24px" }}>
      <div>
        <textarea
          className="textarea mb-4"
          placeholder="오늘 하루 감사했던 일이나 소소한 행복을 적어보세요..."
          value={content}
          onChange={(e) => setContent(e.target.value)}
          disabled={isSubmitting}
        />
        <div style={{ textAlign: "right" }}>
          <button type="submit" className="btn" disabled={isSubmitting || !content.trim()}>
            {isSubmitting ? (
              <span className="pulse">AI가 따뜻한 마음으로 읽고 있어요...</span>
            ) : (
              "감사일기 남기기"
            )}
          </button>
        </div>
      </div>
    </form>
  );
}
