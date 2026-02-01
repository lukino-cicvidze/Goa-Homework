def join_letters_with_while(letters):
    i = 0  
    result = ""  

    while i < len(letters):
        result += letters[i]  
        i += 1  

    print("Combined string:", result)

my_list = ["H", "e", "l", "l", "o"]
join_letters_with_while(my_list)
