
numbers = [1, 2, 3, 4, 6, 8, 9]

for i in range(1, max(numbers)):
    if i not in numbers:
        numbers.append(i)

numbers.sort()  
print(numbers)
