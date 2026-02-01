# List of numbers
numbers = [1, 2, 3, 3, 4, 5]

for i in range(1, len(numbers)):
    if numbers[i] != numbers[i - 1] + 1:  
        numbers.pop(i) 
        break  

print(numbers)
