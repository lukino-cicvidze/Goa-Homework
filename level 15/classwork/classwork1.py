def filter_by_divisibility(lst, num):
    new_list = []
    
    for i in lst:
        if i % num == 0: 
            new_list.append(i)
    
    return new_list

lst = [1, 23, 165, 2, 3, 92, 10, 34, 911]
num = 3
result = filter_by_divisibility(lst, num)
print(result)  
