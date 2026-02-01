def list_with_greater_sum(list1, list2):
    """
    Returns the list which has the greater sum of its integer elements.

    Parameters:
    list1 (list): The first list of integers.
    list2 (list): The second list of integers.

    Returns:
    list: The list with the greater sum. If both have equal sums, returns the first one.
    """
    sum1 = sum(list1)
    sum2 = sum(list2)

    if sum1 >= sum2:
        return list1
    else:
        return list2
