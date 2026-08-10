"use client";

import { useUserStore } from "@/store/useUserStore";
import { useStore } from "@/store/useStore";
import { Share2, VolumeX, Gift, Music4 } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { useEffect } from "react";
import { BadgeModal } from "@/components/BadgeModal";
import { StatsModal } from "@/components/StatsModal";
import { BackpackWidget } from "@/components/BackpackWidget";
import { playSound } from "@/lib/audio";

export function TopBar() {
  const isMuted = useStore(useUserStore, (state) => state.isMuted);
  const updateStreak = useUserStore((state) => state.updateStreak);
  const toggleMute = useUserStore((state) => state.toggleMute);
  const dailyQuest = useStore(useUserStore, (state) => state.dailyQuest);
  const claimDailyQuest = useUserStore((state) => state.claimDailyQuest);

  useEffect(() => {
    updateStreak();

    const unlockAudio = () => {
      playSound.initAudio();
      document.removeEventListener("touchstart", unlockAudio);
      document.removeEventListener("click", unlockAudio);
    };
    document.addEventListener("touchstart", unlockAudio, { once: true });
    document.addEventListener("click", unlockAudio, { once: true });

    return () => {
      document.removeEventListener("touchstart", unlockAudio);
      document.removeEventListener("click", unlockAudio);
    };
  }, [updateStreak]);

  return (
    <header className="sticky top-0 z-50 w-full border-b bg-background">
      <div className="container flex h-16 items-center px-4 md:px-8 mx-auto justify-between max-w-5xl">
        <Link
          href="/"
          className="flex min-h-11 shrink-0 items-center space-x-2 rounded-xl transition-opacity hover:opacity-80 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-4 focus-visible:outline-primary"
          aria-label="脑力星球首页"
        >
          <span className="font-bold text-xl text-primary flex items-center gap-2 whitespace-nowrap">
            <Image
              src="/brand/aimake-symbol.png"
              alt=""
              width={40}
              height={40}
              className="h-10 w-10 object-contain"
              priority
            />
            <span className="hidden md:flex md:flex-col md:items-start">
              <span className="leading-none">Brain Planet</span>
              <span className="mt-1 text-[10px] font-bold uppercase tracking-[0.16em] text-muted-foreground">
                脑力训练场 · Aimake
              </span>
            </span>
          </span>
        </Link>

        <div className="flex items-center space-x-1 sm:space-x-3 overflow-x-auto no-scrollbar pl-2">
          <button
            type="button"
            aria-label="分享脑力星球"
            onClick={async () => {
              const shareData = {
                title: "脑力星球 - 免费儿童益智平台",
                text: "我发现了一个儿童益智游戏站，无需登录，没有广告，还能离线玩！",
                url: "https://kids.aimake.cc",
              };
              if (navigator.share && /mobile|android|iphone|ipad/i.test(navigator.userAgent)) {
                try {
                  await navigator.share(shareData);
                } catch {
                  // user cancelled
                }
              } else {
                navigator.clipboard.writeText("https://kids.aimake.cc");
                alert("游戏链接已复制，快去分享吧！");
              }
            }}
            className="flex min-h-11 items-center rounded-full bg-blue-50 px-3 py-1.5 text-sm font-bold text-blue-600 shadow-sm transition-colors hover:bg-blue-100 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-blue-500"
          >
            <Share2 className="w-4 h-4 sm:mr-1" />
            <span className="hidden sm:inline">分享</span>
          </button>
          <StatsModal />

          {dailyQuest && (
            <button
              type="button"
              aria-label={`每日任务，${dailyQuest.claimed ? "奖励已领取" : `进度 ${dailyQuest.playCount}/3`}`}
              onClick={() => {
                if (dailyQuest.playCount >= 3 && !dailyQuest.claimed) {
                  claimDailyQuest();
                } else if (!dailyQuest.claimed) {
                  alert(
                    `每日任务：今天玩 3 次游戏奖励 100 积分！(进度: ${dailyQuest.playCount}/3)`
                  );
                }
              }}
              className={`flex min-h-11 items-center rounded-full px-2 py-1.5 text-xs font-bold shadow-sm transition-[color,background-color,opacity,transform] focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-blue-500 sm:px-3 sm:text-sm ${
                dailyQuest.claimed
                  ? "bg-gray-100 text-gray-400 cursor-default"
                  : dailyQuest.playCount >= 3
                    ? "bg-green-100 text-green-600 animate-pulse hover:bg-green-200"
                    : "bg-blue-100 text-blue-600 hover:bg-blue-200"
              }`}
              title="每日任务"
            >
              <Gift className="w-4 h-4 sm:mr-1" />
              <span className="hidden sm:inline">
                {dailyQuest.claimed
                  ? "已领"
                  : dailyQuest.playCount >= 3
                    ? "领奖"
                    : `${dailyQuest.playCount}/3`}
              </span>
            </button>
          )}

          <BackpackWidget />
          <BadgeModal />
          <button
            type="button"
            onClick={toggleMute}
            aria-label={isMuted ? "开启音效与音乐" : "关闭音效与音乐"}
            className="min-h-11 min-w-11 rounded-full bg-white p-2 text-gray-500 shadow-sm transition-colors hover:text-indigo-600 focus-visible:outline focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-indigo-500"
            title={isMuted ? "开启音效与音乐" : "关闭音效与音乐"}
          >
            {isMuted ? <VolumeX className="w-5 h-5" /> : <Music4 className="w-5 h-5" />}
          </button>
        </div>
      </div>
    </header>
  );
}
