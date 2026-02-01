def sum_with_while(numbers):
    i = 0  
    total = 0

    while i < len(numbers):
        total += numbers[i]  
        i += 1  

    print("The sum is:", total)

my_list = [3, 7, 2, 9, 5]
sum_with_while(my_list)


