def clean_list(lst):

    int_count = sum(isinstance(item, int) and not isinstance(item, bool) for item in lst)
    
    if len(lst) - int_count == 1:
        return [item for item in lst if isinstance(item, int) and not isinstance(item, bool)]
    else:
        return lst
