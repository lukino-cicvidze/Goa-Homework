def even_last(seq):
    if not seq:
        return 0
    
    even_index_sum = sum(seq[i] for i in range(0, len(seq), 2))
    last_index_value = seq[-1]
    
    return even_index_sum * last_index_value