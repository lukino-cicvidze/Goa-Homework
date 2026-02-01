# List of numbers
numbers = [1, 4, 3, 6, 9, 11, 17, 13, 26, 30]

# Calculate the sum of even numbers and the count of odd numbers
even_sum = sum(num for num in numbers if num % 2 == 0)
odd_count = sum(1 for num in numbers if num % 2 != 0)

print("Sum of even numbers:", even_sum)
print("Count of odd numbers:", odd_count)
