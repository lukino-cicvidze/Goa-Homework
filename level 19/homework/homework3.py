def count_positives_and_sum_negatives(list1, list2):
    """
    Takes two lists of integers and returns:
    - The total count of positive numbers.
    - The sum of all negative numbers.

    Parameters:
    list1 (list): First list of integers.
    list2 (list): Second list of integers.

    Returns:
    tuple: (positive_count, negative_sum)
    """
    combined = list1 + list2
    positive_count = 0
    negative_sum = 0

    for num in combined:
        if num > 0:
            positive_count += 1
        elif num < 0:
            negative_sum += num

    return positive_count, negative_sum
