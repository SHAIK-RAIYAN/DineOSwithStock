import { useEffect } from 'react';
import { supabase } from '@/lib/supabase';
import { usePosStore } from '@/lib/store/posStore';
import { useStockStore } from '@/lib/store/stockStore';

export function useSupabaseRealtime() {
  const upsertTable = usePosStore(state => state.upsertTable);
  const upsertOrder = usePosStore(state => state.upsertOrder);
  const upsertOrderItem = usePosStore(state => state.upsertOrderItem);
  const upsertStockTransaction = useStockStore(state => state.upsertStockTransaction);

  useEffect(() => {
    const channel = supabase.channel('public-changes')
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'tables' },
        (payload) => {
          if (payload.new && 'id' in payload.new) upsertTable(payload.new as any);
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'orders' },
        (payload) => {
          if (payload.new && 'id' in payload.new) upsertOrder(payload.new as any);
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'order_items' },
        (payload) => {
          if (payload.new && 'id' in payload.new) upsertOrderItem(payload.new as any);
        }
      )
      .on(
        'postgres_changes',
        { event: '*', schema: 'public', table: 'stock_transactions' },
        (payload) => {
          if (payload.new && 'id' in payload.new) upsertStockTransaction(payload.new as any);
        }
      )
      .subscribe();

    return () => {
      supabase.removeChannel(channel);
    };
  }, [upsertTable, upsertOrder, upsertOrderItem, upsertStockTransaction]);
}
