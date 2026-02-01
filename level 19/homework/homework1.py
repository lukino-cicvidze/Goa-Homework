def combine_and_sort_lists(list1, list2):
    """
    Combines two lists and sorts them in ascending order.

    Parameters:
    list1 (list): The first list containing only integers.
    list2 (list): The second list containing only integers.

    Returns:
    list: A combined and sorted list in ascending order.
    """
    combined_list = list1 + list2     
    sorted_list = sorted(combined_list) 
    return sorted_list
