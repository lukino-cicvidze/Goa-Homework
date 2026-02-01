def manual_reverse(lst):
    reversed_list = []
    for i in range(len(lst) - 1, -1, -1):
        reversed_list.append(lst[i])
    print("Reversed list:", reversed_list)
    return reversed_list
