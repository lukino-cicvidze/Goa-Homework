def manual_index(lst):
    print("List elements:", lst)
    item = input("Enter the item to find its index: ")
    if item in lst:
        index = lst.index(item)
        print(f"The index of '{item}' is {index}.")
        return index
    else:
      print(f"'{item}' was not found in the list.")
      return None