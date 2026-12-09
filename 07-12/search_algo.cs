class Search_Algo
{
    public int LinearSearch(int[] arr, int target)
    {
        for (int i = 0; i < arr.Length; i++)
        {
            if (arr[i] == target)
            {
                return i; // Return the index of the target element
            }
        }
        return -1; // Return -1 if the target is not found
    }
}