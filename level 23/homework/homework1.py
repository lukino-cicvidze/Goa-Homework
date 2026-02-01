def add_numbers(a, b):
    def convert_to_number(value):
        # თუ არის boolean, ვაქცევთ integer-ად
        if isinstance(value, bool):
            return int(value)
        # თუ არის integer ან float
        elif isinstance(value, (int, float)):
            return value
        # თუ არის string
        elif isinstance(value, str):
            try:
                # ვცდილობთ ჯერ integer-ად ქცევას
                return int(value)
            except ValueError:
                try:
                    # თუ integer-ად ვერ გადაკეთდა, ვცდით float-ზე
                    return float(value)
                except ValueError:
                    raise ValueError(f"მიუღებელი სტრინგი: '{value}'")
        else:
            raise TypeError(f"მიუღებელი ტიპი: {type(value)}")

    num1 = convert_to_number(a)
    num2 = convert_to_number(b)
    return num1 + num2
