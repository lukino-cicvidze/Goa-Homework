def subject_by_type(value):
    if isinstance(value, str):
        print("Literature")
    elif isinstance(value, int) or isinstance(value, float):
        print("Math")
    elif isinstance(value, bool):
        print("Science")
    else:
        print("Unknown type")
