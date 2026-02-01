def sum_values(d):
    total = 0
    for value in d.values():
        total += value
    return total

# example
fruits = {"apples": 5, "bananas": 3, "oranges": 10}
print(sum_values(fruits))  
