'use client';

import React, { useRef, memo } from 'react';
import useTradingViewWidget from '@/hooks/useTradingViewWidget';
import { cn } from '@/lib/utils';

interface TradingViewWidgetProps {
  title?: string;
  scriptUrl: string;
  config: Record<string, unknown>;
  height?: number;
  className?: string;
}

const TradingViewWidget = ({
  title,
  scriptUrl,
  config,
  height=600,
  className,
}: TradingViewWidgetProps) => {
  const containerRef: React.RefObject<HTMLDivElement | null> =
    useTradingViewWidget(scriptUrl, config, height);

 
  return (
    <div className="w-full">
  {title && (
    <h3 className="font-semibold text-2xl text-gray-100 mb-5">
      {title}
    </h3>
  )}

  <div
    className={cn('tradingview-widget-container', className)}
    ref={containerRef}
  >
    <div
      className="tradingview-widget-container__widget"
      style={{ height, width: '100%' }}
    />

    <div className="tradingview-widget-copyright">
      <a href="https://www.tradingview.com/" target="_blank" rel="noopener nofollow">
        <span className="blue-text">Track all markets on TradingView</span>
      </a>
    </div>
  </div>
</div> 
  );
}

export default memo(TradingViewWidget);
