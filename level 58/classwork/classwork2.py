def check_number(num):
    if num > 0:
        return "It is positive."
    elif num < 0:
        return "It is negative."
    else:
        return "Zero"

# example:
print(check_number(5))   
print(check_number(-3))  
print(check_number(0))   
