def remove_divisible_by_three(numbers):
    """
    Removes all elements from the list that are divisible by 3.

    Parameters:
    numbers (list): A list of integers.

    Returns:
    list: A new list without elements divisible by 3.
    """
    filtered = [num for num in numbers if num % 3 != 0]
    return filtered
