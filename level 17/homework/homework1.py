def manual_remove(lst):
    print("List elements:", lst)
    item = input("Which item would you like to remove? ")
    if item in lst:
        lst.remove(item)
        print(f"{item} was successfully removed.")
    else:
        print(f"{item} was not found in the list.")
    return lst
