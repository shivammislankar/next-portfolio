"use client";

import { useEffect } from "react";

import { startBoard } from "@/lib/board";

export const BoardMotion = () => {
  useEffect(() => {
    const stage = document.getElementById("top");
    return stage ? startBoard(stage) : undefined;
  }, []);
  return null;
};
