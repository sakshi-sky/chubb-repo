namespace OopExercises;

interface IFileStorage
{
    void Save(string fileName);
    void Delete(string fileName);
}

class LocalFileStorage : IFileStorage
{
    public void Save(string fileName)
    {
        Console.WriteLine($"Saved {fileName} to local disk");
    }

    public void Delete(string fileName)
    {
        Console.WriteLine($"Deleted {fileName} from local disk");
    }
}

class AzureFileStorage : IFileStorage
{
    public void Save(string fileName)
    {
        Console.WriteLine($"Saved {fileName} to Azure Blob Storage");
    }

    public void Delete(string fileName)
    {
        Console.WriteLine($"Deleted {fileName} from Azure Blob Storage");
    }
}

class AwsFileStorage : IFileStorage
{
    public void Save(string fileName)
    {
        Console.WriteLine($"Saved {fileName} to AWS S3");
    }

    public void Delete(string fileName)
    {
        Console.WriteLine($"Deleted {fileName} from AWS S3");
    }
}

class FileManager
{
    public void Upload(IFileStorage storage, string fileName)
    {
        storage.Save(fileName);
    }

    public void Upload(IFileStorage storage, string[] fileNames)
    {
        foreach (string fileName in fileNames)
        {
            storage.Save(fileName);
        }
    }
}
