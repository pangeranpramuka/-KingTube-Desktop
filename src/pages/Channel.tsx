import React, { useCallback, useState } from "react";
import { useNavigate, useParams, useSearchParams } from "react-router-dom";
import { Loader2, Play, X } from "lucide-react";
import { Button } from "../components/ui/Button";
import { ChannelAboutDialog } from "../components/channel/ChannelAboutDialog";
import { ChannelFilters } from "../components/channel/ChannelFilters";
import { ChannelHero } from "../components/channel/ChannelHero";
import { ChannelHome } from "../components/channel/ChannelHome";
import { ChannelPageSkeleton, TabSkeleton } from "../components/channel/ChannelPageSkeleton";
import { ChannelPlaylistsGrid } from "../components/channel/ChannelPlaylistsGrid";
import { ChannelPostsFeed } from "../components/channel/ChannelPostsFeed";
import { ChannelShortsGrid } from "../components/channel/ChannelShortsGrid";
import { ChannelTabs } from "../components/channel/ChannelTabs";
import { AiChannelNotice } from "../components/channel/AiChannelNotice";
import { VideoGrid } from "../components/video/VideoGrid";
import {
  itemsOfLayout,
  layoutForKind,
  tabForSection,
  visibleTabs,
  type ChannelLayout,
} from "../lib/channelLayout";
import { getString } from "../lib/i18n/index";
import { useChannelFeed, useChannelPage } from "../lib/useChannelPage";
import { useInfiniteSentinel } from "../lib/useInfiniteSentinel";
import { useWatchedVideoIds } from "../lib/useWatchedFilter";
import { usePlayerStore } from "../store/usePlayerStore";
import type { ChannelFilterOption } from "../types/channel";
import type {
  ChannelItem,
  PlaylistSummary,
  PostSummary,
  ShortVideoSummary,
  VideoItemSummary,
  VideoSummary,
} from "../types/video";

function TabItems({
  layout,
  items,
  onPlay,
  onAddToQueue,
  setQueue,
}: {
  layout: ChannelLayout;
  items: ChannelItem[];
  onPlay: (video: VideoSummary) => void;
  onAddToQueue: (video: VideoSummary) => void;
  setQueue: (videos: VideoSummary[], index: number) => void;
}) {
  switch (layout) {
    case "shorts":
      return <ChannelShortsGrid shorts={itemsOfLayout<ShortVideoSummary>(items, "shorts")} />;
    case "playlists":
      return <ChannelPlaylistsGrid playlists={itemsOfLayout<PlaylistSummary>(items, "playlists")} />;
    case "posts":
      return <ChannelPostsFeed posts={itemsOfLayout<PostSummary>(items, "posts")} />;
    default: {
      const videos = itemsOfLayout<VideoItemSummary>(items, "videos");
      return (
        <div className="space-y-4">
          {videos.length > 0 && (
            <div className="flex items-center justify-between pb-3 border-b border-outline-soft/30">
              <span className="text-xs font-bold text-chrome-neutral-400 uppercase tracking-wider">
                {videos.length} Video
              </span>
              <Button
                variant="primary"
                onClick={() => {
                  setQueue(videos, 0);
                  onPlay(videos[0]!);
                }}
                className="flex items-center gap-2 cursor-pointer shadow-md"
              >
                <Play size={16} className="fill-current" />
                <span>{getString("music_play_all")}</span>
              </Button>
            </div>
          )}
          <VideoGrid
            videos={videos}
            onPlay={onPlay}
            onAddToQueue={onAddToQueue}
            hideChannelAvatar={true}
          />
        </div>
      );
    }
  }
}

const EmptyState: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <div className="flex flex-col items-center justify-center gap-4 rounded-2xl border border-dashed border-chrome-neutral-800 p-6 py-20 text-center text-sm font-medium text-chrome-neutral-500">
    {children}
  </div>
);

interface ChannelProps {
  onPlay?: (video: VideoSummary) => void;
  onAddToQueue?: (video: VideoSummary) => void;
}

export const Channel: React.FC<ChannelProps> = () => {
  const { id = "" } = useParams();
  const [searchParams] = useSearchParams();
  const rawTab = searchParams.get("tab");
  const tabKind = rawTab ? (rawTab as string) : undefined;
  const navigate = useNavigate();

  const [aboutOpen, setAboutOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState("");
  const [activeSearch, setActiveSearch] = useState("");

  const { details, page, loading, failed, retry } = useChannelPage(id);
  const tabs = visibleTabs(page?.tabs ?? []);
  const defaultKind = tabs[0]?.kind ?? "home";
  const requestedKind = activeSearch ? null : (tabKind ?? defaultKind);

  const { view, feed, setView } = useChannelFeed(id, tabs, requestedKind, activeSearch);
  const layout = layoutForKind(view.kind);
  const isHome = view.kind === "home" && !activeSearch;

  const sentinelRef = useInfiniteSentinel(feed.hasMore && !feed.loadingMore, feed.loadMore);
  const watched = useWatchedVideoIds(isHome);

  const onPlay = (video: VideoSummary) => {
    navigate(`/watch/${video.id}`);
  };

  const onAddToQueue = (video: VideoSummary) => {
    usePlayerStore.getState().addToQueue(video);
  };

  const openTab = useCallback(
    (kind: string) => {
      setActiveSearch("");
      setSearchQuery("");
      const params = new URLSearchParams(searchParams);
      if (kind === defaultKind) params.delete("tab");
      else params.set("tab", kind);
      navigate({ search: params.toString() ? `?${params.toString()}` : "" }, { replace: true });
      setView({ kind, request: { key: `t:${kind}` } });
    },
    [defaultKind, navigate, searchParams, setView],
  );

  const openSeeAll = useCallback(
    (section: { more?: { playlistId?: string; params?: string } }) => {
      const playlistId = section.more?.playlistId;
      if (playlistId) {
        navigate(`/playlist/${playlistId}`);
        return;
      }
      const tab = tabForSection(section, tabs);
      const params = section.more?.params;
      if (!tab || !params) return;
      setView({ kind: tab.kind, request: { key: `p:${params}`, params } });
    },
    [navigate, tabs],
  );

  const selectFilter = useCallback((option: ChannelFilterOption) => {
    setView((current) => {
      if (option.continuation) {
        return { ...current, request: { key: `c:${option.continuation}`, continuation: option.continuation } };
      }
      if (option.params) return { ...current, request: { key: `p:${option.params}`, params: option.params } };
      return current;
    });
  }, []);

  const closeAbout = useCallback(() => setAboutOpen(false), []);

  if (loading && !details) return <ChannelPageSkeleton />;

  if (failed || !details) {
    return (
      <div className="flex flex-grow flex-col items-center justify-center gap-4 bg-background px-6 py-24 text-center">
        <h2 className="text-2xl font-bold tracking-tight text-chrome-neutral-100">
          {getString("channel_unavailable_title")}
        </h2>
        <p className="max-w-md text-sm text-chrome-neutral-400">{getString("channel_unavailable_body")}</p>
        <Button variant="secondary" onClick={retry}>
          {getString("retry")}
        </Button>
      </div>
    );
  }

  const setQueue = usePlayerStore((state) => state.setQueue);

  const submitSearch = () => {
    if (searchQuery.trim()) setActiveSearch(searchQuery.trim());
  };
  const clearSearch = () => {
    setSearchQuery("");
    setActiveSearch("");
  };
  const items = feed.feed?.items ?? [];

  const handlePlayAll = useCallback(() => {
    const rawItems = feed.feed?.items ?? page?.home?.items ?? [];
    const videos = itemsOfLayout<VideoItemSummary>(rawItems, "videos");
    const firstVideo = videos[0];
    if (firstVideo) {
      setQueue(videos, 0);
      onPlay(firstVideo);
    }
  }, [feed.feed, page?.home, setQueue, onPlay]);

  return (
    <div className="relative flex-grow bg-background">
      <ChannelHero
        channelInfo={details}
        onOpenAbout={details.aboutToken ? () => setAboutOpen(true) : undefined}
        onPlayAll={handlePlayAll}
      />
      <AiChannelNotice channel={details} />

      <ChannelTabs
        tabs={tabs}
        activeKind={activeSearch ? null : view.kind}
        onTabChange={openTab}
        searchQuery={searchQuery}
        onSearchQueryChange={setSearchQuery}
        onSearchSubmit={submitSearch}
        onSearchClear={clearSearch}
      />

      <div className="mx-auto px-4 py-8 sm:px-6 lg:px-8">
        {activeSearch && (
          <div className="mb-6 flex items-center justify-between border-b border-outline-soft pb-3">
            <h2 className="text-base font-semibold text-chrome-neutral-200">
              {getString("channel_search_results", activeSearch)}
            </h2>
            <button
              type="button"
              onClick={clearSearch}
              className="flex items-center gap-1 rounded-full border border-chrome-neutral-800 bg-surface-container-low px-2.5 py-1 text-xs font-medium text-chrome-neutral-400 transition-colors hover:text-chrome-neutral-200"
            >
              <X size={12} /> {getString("channel_search_clear")}
            </button>
          </div>
        )}

        {!isHome && feed.feed && <ChannelFilters groups={feed.feed.filters} onSelect={selectFilter} />}

        {feed.loading ? (
          <TabSkeleton layout={layout} onPlay={onPlay} />
        ) : feed.failed ? (
          <EmptyState>
            {getString("channel_tab_error")}
            <Button variant="secondary" onClick={feed.retry}>
              {getString("retry")}
            </Button>
          </EmptyState>
        ) : isHome ? (
          <ChannelHome
            sections={feed.feed?.sections ?? []}
            watched={watched}
            canSeeAll={canSeeAll}
            onSeeAll={openSeeAll}
            onPlay={onPlay}
            onAddToQueue={onAddToQueue}
          />
        ) : items.length === 0 ? (
          <EmptyState>
            {activeSearch ? getString("channel_search_empty", activeSearch) : getString("channel_tab_empty")}
          </EmptyState>
        ) : (
          <TabItems layout={layout} items={items} onPlay={onPlay} onAddToQueue={onAddToQueue} setQueue={setQueue} />
        )}

        <div ref={sentinelRef} aria-hidden="true" />
        {feed.loadingMore && (
          <div className="flex justify-center py-8">
            <Loader2 className="animate-spin text-[var(--color-primary)]" size={24} />
          </div>
        )}
      </div>

      <ChannelAboutDialog channel={details} open={aboutOpen} onClose={closeAbout} />
    </div>
  );
};

export default Channel;
